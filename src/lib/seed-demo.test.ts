import { beforeEach, describe, expect, it, vi } from 'vitest';

const mockDb = vi.hoisted(() => ({
  user: {
    count: vi.fn(),
    findUnique: vi.fn(),
    create: vi.fn(),
  },
  school: {
    findFirst: vi.fn(),
    create: vi.fn(),
  },
  academicYear: {
    findFirst: vi.fn(),
    create: vi.fn(),
  },
  admin: {
    create: vi.fn(),
    findFirst: vi.fn(),
  },
  teacher: {
    create: vi.fn(),
    findFirst: vi.fn(),
  },
  class: {
    findFirst: vi.fn(),
    create: vi.fn(),
  },
  student: {
    create: vi.fn(),
    findFirst: vi.fn(),
  },
}));

vi.mock('@/lib/db', () => ({ db: mockDb }));
vi.mock('@/lib/auth', () => ({
  hashPassword: vi.fn(async (password: string) => `hashed:${password}`),
}));

import { ensureDemoData } from './seed-demo';

describe('ensureDemoData', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('adds the missing demo admin account when other users already exist', async () => {
    mockDb.user.count.mockResolvedValue(1);
    mockDb.user.findUnique.mockResolvedValue(null);
    mockDb.school.findFirst.mockResolvedValue({ id: 'school-1' });
    mockDb.user.create.mockImplementation(async ({ data }: any) => ({ id: `${data.email}-id`, ...data }));
    mockDb.admin.create.mockResolvedValue({ id: 'admin-link' });

    await ensureDemoData();

    expect(mockDb.user.create).toHaveBeenCalledWith(expect.objectContaining({
      data: expect.objectContaining({ email: 'admin@example.com' }),
    }));
    expect(mockDb.admin.create).toHaveBeenCalledWith(expect.objectContaining({
      data: expect.objectContaining({ userId: 'admin@example.com-id', schoolId: 'school-1' }),
    }));
  });
});
