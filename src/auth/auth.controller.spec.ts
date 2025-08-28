import { Test, TestingModule } from '@nestjs/testing';
import { AuthController } from './auth.controller';
import { AuthService } from './auth.service';

describe('AuthController', () => {
  let controller: AuthController;
  let service: AuthService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [AuthController],
      providers: [
        {
          provide: AuthService,
          useValue: {
            validateUser: jest
              .fn()
              .mockResolvedValue({ id: 1, email: 'test@test.com' }),
            login: jest.fn().mockReturnValue({ access_token: 'token' }),
          },
        },
      ],
    }).compile();

    controller = module.get<AuthController>(AuthController);
    service = module.get<AuthService>(AuthService);
  });

  it('should return access_token on valid login', async () => {
    const result = await controller.login({
      email: 'test@test.com',
      password: '123456',
    });
    expect(result).toHaveProperty('access_token');
  });

  it('should return error on invalid login', async () => {
    jest.spyOn(service, 'validateUser').mockResolvedValueOnce(null);
    const result = await controller.login({
      email: 'wrong@test.com',
      password: 'wrong',
    });
    expect(result).toHaveProperty('error');
  });
});
