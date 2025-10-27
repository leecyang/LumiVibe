import express, { Request, Response } from 'express';
import { supabase } from '../lib/supabase.js';

const router = express.Router();

// Mock AI chat function (replace with actual AI integration later)
const generateAIResponse = async (message: string): Promise<string> => {
  // Simulate AI processing delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  
  const responses = {
    greeting: [
      "你好！我是你的专属美丽顾问，很高兴为你服务！有什么想要咨询的吗？",
      "嗨！今天想聊什么呢？我可以为你提供穿搭、妆容或者美丽相关的建议哦～",
      "你好呀！我在这里陪伴你，有任何关于美丽的问题都可以问我！"
    ],
    outfit: [
      "关于穿搭，我建议你可以根据场合来选择。日常可以选择舒适简约的风格，正式场合可以选择更精致的搭配。颜色搭配上，可以尝试同色系或者撞色搭配。",
      "穿搭的关键是要符合你的身材和气质。建议多尝试不同的风格，找到最适合自己的。配饰也很重要，一个精致的包包或者项链都能提升整体造型。",
      "今天想尝试什么风格呢？我可以根据你的喜好推荐一些搭配方案。记住，自信是最好的装饰！"
    ],
    makeup: [
      "妆容方面，建议从基础的底妆开始。选择适合自己肤质的粉底，然后根据场合调整妆容浓淡。眼妆可以突出你的眼部特色，唇妆选择适合的颜色。",
      "化妆的技巧需要多练习。建议从简单的日常妆开始，逐渐尝试更复杂的妆容。记住，妆容要与你的穿搭和场合相协调。",
      "你的肌肤状态怎么样？我可以根据你的肌肤特点推荐适合的妆容。护肤是化妆的基础，一定要做好基础护理哦！"
    ],
    general: [
      "美丽不仅仅是外在的装扮，更重要的是内在的自信和气质。保持良好的心态，多运动，注意饮食，这些都会让你由内而外散发魅力。",
      "每个人都有自己独特的美，关键是要发现和展现自己的特色。不要盲目跟风，找到适合自己的风格最重要。",
      "我觉得你很棒！美丽是一个过程，享受这个过程比结果更重要。有什么具体想了解的吗？"
    ]
  };
  
  const lowerMessage = message.toLowerCase();
  
  if (lowerMessage.includes('你好') || lowerMessage.includes('hi') || lowerMessage.includes('hello')) {
    return responses.greeting[Math.floor(Math.random() * responses.greeting.length)];
  } else if (lowerMessage.includes('穿搭') || lowerMessage.includes('搭配') || lowerMessage.includes('衣服')) {
    return responses.outfit[Math.floor(Math.random() * responses.outfit.length)];
  } else if (lowerMessage.includes('妆容') || lowerMessage.includes('化妆') || lowerMessage.includes('美妆')) {
    return responses.makeup[Math.floor(Math.random() * responses.makeup.length)];
  } else {
    return responses.general[Math.floor(Math.random() * responses.general.length)];
  }
};

// Send chat message
router.post('/message', async (req: Request, res: Response) => {
  try {
    const { message } = req.body;
    const userId = req.headers['user-id'] as string;

    if (!userId) {
      return res.status(401).json({
        success: false,
        error: 'User ID required'
      });
    }

    if (!message || message.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Message is required'
      });
    }

    // Generate AI response
    const aiResponse = await generateAIResponse(message.trim());

    // Save chat message to database
    const { data: chatData, error: dbError } = await supabase
      .from('chat_messages')
      .insert({
        user_id: userId,
        message: message.trim(),
        response: aiResponse
      })
      .select()
      .single();

    if (dbError) {
      console.error('Database error:', dbError);
      return res.status(500).json({
        success: false,
        error: 'Failed to save chat message'
      });
    }

    res.json({
      success: true,
      data: {
        message: chatData.message,
        response: chatData.response,
        created_at: chatData.created_at
      }
    });

  } catch (error) {
    console.error('Chat message error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Get chat history
router.get('/history/:userId', async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;
    const { page = 1, limit = 20 } = req.query;
    
    const offset = (Number(page) - 1) * Number(limit);

    const { data: messages, error } = await supabase
      .from('chat_messages')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: false })
      .range(offset, offset + Number(limit) - 1);

    if (error) {
      console.error('Database error:', error);
      return res.status(500).json({
        success: false,
        error: 'Failed to fetch chat history'
      });
    }

    // Reverse to show oldest first
    const reversedMessages = messages.reverse();

    res.json({
      success: true,
      data: reversedMessages
    });

  } catch (error) {
    console.error('Get chat history error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Delete chat message
router.delete('/:messageId', async (req: Request, res: Response) => {
  try {
    const { messageId } = req.params;
    const userId = req.headers['user-id'] as string;

    if (!userId) {
      return res.status(401).json({
        success: false,
        error: 'User ID required'
      });
    }

    const { error: deleteError } = await supabase
      .from('chat_messages')
      .delete()
      .eq('id', messageId)
      .eq('user_id', userId);

    if (deleteError) {
      console.error('Delete error:', deleteError);
      return res.status(500).json({
        success: false,
        error: 'Failed to delete message'
      });
    }

    res.json({
      success: true,
      message: 'Chat message deleted successfully'
    });

  } catch (error) {
    console.error('Delete chat message error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

// Clear chat history
router.delete('/history/:userId', async (req: Request, res: Response) => {
  try {
    const { userId } = req.params;
    const requestUserId = req.headers['user-id'] as string;

    if (!requestUserId || requestUserId !== userId) {
      return res.status(401).json({
        success: false,
        error: 'Unauthorized'
      });
    }

    const { error: deleteError } = await supabase
      .from('chat_messages')
      .delete()
      .eq('user_id', userId);

    if (deleteError) {
      console.error('Delete error:', deleteError);
      return res.status(500).json({
        success: false,
        error: 'Failed to clear chat history'
      });
    }

    res.json({
      success: true,
      message: 'Chat history cleared successfully'
    });

  } catch (error) {
    console.error('Clear chat history error:', error);
    res.status(500).json({
      success: false,
      error: 'Internal server error'
    });
  }
});

export default router;