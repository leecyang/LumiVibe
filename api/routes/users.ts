import express, { Request, Response } from 'express';
import { supabase } from '../lib/supabase.js';

const router = express.Router();

// Get user profile
router.get('/:userId', async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;

    const { data: user, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', userId)
      .single();

    if (error) {
      console.error('Database error:', error);
      return res.status(404).json({
        success: false,
        error: 'User not found'
      });
    }

    res.json({
      success: true,
      data: user
    });

  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Update user profile
router.put('/:userId', async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;
    const { name, avatar_url } = req.body;
    const requestUserId = req.headers['user-id'] as string;

    if (!requestUserId || requestUserId !== userId) {
      return res.status(401).json({
        success: false,
        error: 'Unauthorized'
      });
    }

    const updateData: any = {};
    if (name) updateData.name = name;
    if (avatar_url) updateData.avatar_url = avatar_url;

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({
        success: false,
        error: 'No valid fields to update'
      });
    }

    const { data: user, error } = await supabase
      .from('users')
      .update(updateData)
      .eq('id', userId)
      .select()
      .single();

    if (error) {
      console.error('Database error:', error);
      return res.status(500).json({
        success: false,
        error: 'Failed to update user'
      });
    }

    res.json({
      success: true,
      data: user
    });

  } catch (error) {
    console.error('Update user error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Get user statistics
router.get('/:userId/stats', async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;

    // Get photo count
    const { count: photoCount, error: photoError } = await supabase
      .from('photos')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId);

    if (photoError) {
      console.error('Photo count error:', photoError);
      return res.status(500).json({
        success: false,
        error: 'Failed to get photo count'
      });
    }

    // Get photos with analysis results for score calculations
    const { data: photos, error: photosError } = await supabase
      .from('photos')
      .select('analysis_result, created_at')
      .eq('user_id', userId)
      .not('analysis_result', 'is', null);

    if (photosError) {
      console.error('Photos error:', photosError);
      return res.status(500).json({
        success: false,
        error: 'Failed to get photos'
      });
    }

    // Calculate statistics
    let averageScore = 0;
    let bestScore = 0;
    let streak = 0;

    if (photos && photos.length > 0) {
      const scores = photos.map(photo => photo.analysis_result?.overall_score || 0);
      averageScore = scores.reduce((sum, score) => sum + score, 0) / scores.length;
      bestScore = Math.max(...scores);

      // Calculate streak (consecutive days with photos)
      const today = new Date();
      const sortedDates = photos
        .map(photo => new Date(photo.created_at).toDateString())
        .filter((date, index, arr) => arr.indexOf(date) === index)
        .sort((a, b) => new Date(b).getTime() - new Date(a).getTime());

      let currentDate = new Date(today);
      for (const dateStr of sortedDates) {
        const photoDate = new Date(dateStr);
        const diffDays = Math.floor((currentDate.getTime() - photoDate.getTime()) / (1000 * 60 * 60 * 24));
        
        if (diffDays === streak) {
          streak++;
          currentDate = photoDate;
        } else {
          break;
        }
      }
    }

    // Get chat message count
    const { count: chatCount, error: chatError } = await supabase
      .from('chat_messages')
      .select('*', { count: 'exact', head: true })
      .eq('user_id', userId);

    if (chatError) {
      console.error('Chat count error:', chatError);
      return res.status(500).json({
        success: false,
        error: 'Failed to get chat count'
      });
    }

    res.json({
      success: true,
      data: {
        totalPhotos: photoCount || 0,
        averageScore: Number(averageScore.toFixed(1)),
        bestScore: Number(bestScore.toFixed(1)),
        streak: streak,
        totalChats: chatCount || 0
      }
    });

  } catch (error) {
    console.error('Get user stats error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Create or update user profile (for first-time users)
router.post('/', async (req: Request, res: Response) => {
  try {
    const { id, email, name, avatar_url } = req.body;

    if (!id || !email || !name) {
      return res.status(400).json({
        success: false,
        error: 'ID, email, and name are required'
      });
    }

    // Try to insert new user, or update if exists
    const { data: user, error } = await supabase
      .from('users')
      .upsert({
        id,
        email,
        name,
        avatar_url: avatar_url || null
      })
      .select()
      .single();

    if (error) {
      console.error('Database error:', error);
      return res.status(500).json({
        success: false,
        error: 'Failed to create/update user'
      });
    }

    res.json({
      success: true,
      data: user
    });

  } catch (error) {
    console.error('Create user error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

export default router;