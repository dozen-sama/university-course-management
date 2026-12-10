const { askAI } = require('./aiService');

describe('askAI', () => {
  test('AI-аас mock хариу авах', async () => {
    const mockAIClient = {
      answer: jest.fn().mockResolvedValue('Mock хариулт'),
    };

    const result = await askAI(mockAIClient, 'REST API гэж юу вэ?');

    expect(result).toBe('Mock хариулт');
    expect(mockAIClient.answer).toHaveBeenCalledWith('REST API гэж юу вэ?');
  });

  test('Хоосон хариулт буцааж болохгүй', async () => {
    const mockAIClient = {
      findById: jest.fn().mockResolvedValue({ id: 1, status: 'closed', answer: jest.fn() }),
      answer: jest.fn().mockResolvedValue(true),
    };

    await expect(askAI(mockAIClient, ' '))
        .rejects.toThrow('Асуулт хоосон байна');
    expect(mockAIClient.answer).not.toHaveBeenCalled();
  });
});