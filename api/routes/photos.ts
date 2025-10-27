import express, { Request, Response } from 'express';
import multer from 'multer';
import { supabase } from '../lib/supabase.js';
import type { AnalysisResult } from '../lib/supabase.js';

const router = express.Router();

// Configure multer for memory storage
const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 10 * 1024 * 1024 // 10MB limit
  }
});

// Mock AI analysis function (replace with actual AI integration later)
const analyzePhoto = async (imageBuffer: Buffer): Promise<AnalysisResult> => {
  // Simulate AI processing delay
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // Mock analysis results
  const outfitScore = Math.random() * 2 + 8; // 8-10
  const makeupScore = Math.random() * 2 + 8; // 8-10
  const atmosphereScore = Math.random() * 2 + 8; // 8-10
  const overallScore = (outfitScore + makeupScore + atmosphereScore) / 3;
  
  const comments = [
    "今天的整体造型非常棒！妆容清新自然，穿搭色彩搭配和谐，整体氛围感很好。",
    "你的妆容很有层次感，眼妆特别出色。穿搭风格很适合你，展现了很好的个人品味。",
    "整体搭配很协调，色彩运用得当。妆容自然清新，给人很舒服的感觉。",
    "今天的造型很有个性！妆容精致，穿搭有自己的风格，整体很有魅力。"
  ];
  
  const suggestionsList = [
    ["可以尝试添加一些精致的配饰", "妆容可以稍微加强眼部轮廓", "服装颜色搭配已经很好了"],
    ["建议尝试不同的发型来搭配", "可以选择更鲜艳的唇色", "配饰的选择可以更大胆一些"],
    ["妆容可以尝试更多层次", "穿搭可以加入一些亮点元素", "整体风格保持得很好"],
    ["可以尝试不同的色彩搭配", "妆容技巧已经很棒了", "建议保持这种自然的风格"]
  ];
  
  return {
    outfit_score: Number(outfitScore.toFixed(1)),
    makeup_score: Number(makeupScore.toFixed(1)),
    atmosphere_score: Number(atmosphereScore.toFixed(1)),
    overall_score: Number(overallScore.toFixed(1)),
    comment: comments[Math.floor(Math.random() * comments.length)],
    suggestions: suggestionsList[Math.floor(Math.random() * suggestionsList.length)]
  };
};

// Upload and analyze photo
router.post('/upload', upload.single('photo'), async (req: Request, res: Response) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        error: 'No photo uploaded'
      });
    }

    const userId = req.headers['user-id'] as string;
    if (!userId) {
      return res.status(401).json({
        success: false,
        error: 'User ID required'
      });
    }

    // Upload image to Supabase Storage
    const fileName = `${userId}/${Date.now()}-${req.file.originalname}`;
    const { data: uploadData, error: uploadError } = await supabase.storage
      .from('photos')
      .upload(fileName, req.file.buffer, {
        contentType: req.file.mimetype,
        upsert: false
      });

    if (uploadError) {
      console.error('Upload error:', uploadError);
      return res.status(500).json({
        success: false,
        error: 'Failed to upload photo'
      });
    }

    // Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from('photos')
      .getPublicUrl(fileName);

    // Analyze the photo
    const analysisResult = await analyzePhoto(req.file.buffer);

    // Save photo record to database
    const { data: photoData, error: dbError } = await supabase
      .from('photos')
      .insert({
        user_id: userId,
        image_url: publicUrl,
        analysis_result: analysisResult
      })
      .select()
      .single();

    if (dbError) {
      console.error('Database error:', dbError);
      return res.status(500).json({
        success: false,
        error: 'Failed to save photo record'
      });
    }

    res.json({
      success: true,
      data: {
        photo: photoData,
        analysis: analysisResult
      }
    });

  } catch (error) {
    console.error('Photo upload error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Get user's photos
router.get('/user/:userId', async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;
    const { page = 1, limit = 10 } = req.query;
    
    const offset = (Number(page) - 1) * Number(limit);

    const { data: photos, error } = await supabase
      .from('photos')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .range(offset, offset + Number(limit) - 1);

    if (error) {
      console.error('Database error:', error);
      return res.status(500).json({
        success: false,
        error: 'Failed to fetch photos'
      });
    }

    res.json({
      success: true,
      data: photos
    });

  } catch (error) {
    console.error('Get photos error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Get single photo
router.get('/:photoId', async (req: Request, res: Response) => {
  try {
    const { photoId } = req.params;

    const { data: photo, error } = await supabase
      .from('photos')
      .select('*')
      .eq('id', photoId)
      .single();

    if (error) {
      console.error('Database error:', error);
      return res.status(404).json({
        success: false,
        error: 'Photo not found'
      });
    }

    res.json({
      success: true,
      data: photo
    });

  } catch (error) {
    console.error('Get photo error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Delete photo
router.delete('/:photoId', async (req: Request, res: Response) => {
  try {
    const { photoId } = req.params;
    const userId = req.headers['user-id'] as string;

    if (!userId) {
      return res.status(401).json({
        success: false,
        error: 'User ID required'
      });
    }

    // Get photo to check ownership and get image URL
    const { data: photo, error: fetchError } = await supabase
      .from('photos')
      .select('*')
      .eq('id', photoId)
      .eq('user_id', userId)
      .single();

    if (fetchError || !photo) {
      return res.status(404).json({
        success: false,
        error: 'Photo not found'
      });
    }

    // Delete from storage
    const fileName = photo.image_url.split('/').pop();
    if (fileName) {
      await supabase.storage
        .from('photos')
        .remove([`${userId}/${fileName}`]);
    }

    // Delete from database
    const { error: deleteError } = await supabase
      .from('photos')
      .delete()
      .eq('id', photoId)
      .eq('user_id', userId);

    if (deleteError) {
      console.error('Delete error:', deleteError);
      return res.status(500).json({
        success: false,
        error: 'Failed to delete photo'
      });
    }

    res.json({
      success: true,
      message: 'Photo deleted successfully'
    });

  } catch (error) {
    console.error('Delete photo error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

export default router;