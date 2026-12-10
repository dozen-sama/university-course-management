const { registerStudent } = require('./enrollmentService');
// 1
describe('registerStudent', () => {
  test('Нээлттэй хичээлд оюутан бүртгэх', async () => {
    const mockRepository = {
      findById: jest.fn().mockResolvedValue({ id: 1, status: 'open' }),
      addStudent: jest.fn().mockResolvedValue(true),
    };

    const result = await registerStudent(mockRepository, 1, 10);

    expect(result.success).toBe(true);
    expect(mockRepository.addStudent).toHaveBeenCalledWith(1, 10);
  });

  // 2
   test('Хичээл олдоогүй бол алдаа өгнө', async () => {
    const mockRepository = {
      findById: jest.fn().mockResolvedValue(null),
      addStudent: jest.fn(),
    };

    await expect(registerStudent(mockRepository, 99, 10))
      .rejects.toThrow('Хичээл олдсонгүй');
  });

  //3
  test('Бүртгэл хаалттай бол addStudent дуудагдахгүй', async () => {
    const mockRepository = {
      findById: jest.fn().mockResolvedValue({ id: 1, status: 'closed', addStudent: jest.fn() }),
      addStudent: jest.fn().mockResolvedValue(true),
    };

    await expect(registerStudent(mockRepository, 1, 10))
        .rejects.toThrow('Бүртгэл хаагдсан байна');
    expect(mockRepository.addStudent).not.toHaveBeenCalled();
  });

  // 4
  test('Repository хадгалалтын алдааг дамжуулна', async () => {
    const mockRepository = {
        findById: jest.fn().mockResolvedValue({ id: 1, status: 'open'}),
        addStudent: jest.fn().mockRejectedValue(new Error('DB алдаа')),
    };
    await expect(registerStudent(mockRepository, 1, 10))
        .rejects.toThrow('DB алдаа');
  });

  //5
  test('Оюутныг давхар бүртгэхгүй', async () => {
    const mockRepository = {
        findById: jest.fn().mockResolvedValue({ id: 1, status: 'open', studentIds: [10] }),
        addStudent: jest.fn(),
    };

    await expect(registerStudent(mockRepository, 1, 10))
        .rejects.toThrow('Оюутан аль хэдийн бүртгэлтэй байна');
    expect(mockRepository.addStudent).not.toHaveBeenCalled();
  });
});