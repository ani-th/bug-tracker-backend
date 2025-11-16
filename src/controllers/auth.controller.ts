import {repository} from '@loopback/repository';
import {
  post,
  get,
  requestBody,
  response,
  HttpErrors,
  getModelSchemaRef,
} from '@loopback/rest';
import {UserRepository} from '../repositories';
import {Auth, User} from '../models';
import {authenticate, TokenService} from '@loopback/authentication';
import {SecurityBindings, securityId, UserProfile} from '@loopback/security';
import {TokenServiceBindings} from '@loopback/authentication-jwt';
import {inject} from '@loopback/core';

export class AuthController {
  constructor(
    @repository(UserRepository)
    protected userRepository: UserRepository,

    @inject(TokenServiceBindings.TOKEN_SERVICE)
    public jwtService: TokenService,
  ) {}

  @post('/signup')
  @response(200, {
    description: 'Signup successful',
    content: {'application/json': {schema: getModelSchemaRef(Auth)}},
  })
  async signup(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Auth, {
            title: 'NewUser',
            exclude: ['id'],
          }),
        },
      },
    })
    user: Auth,
  ): Promise<Auth> {
    // Check duplicate email
    const existing = await this.userRepository.findOne({
      where: {email: user.email},
    });

    if (existing) {
      throw new HttpErrors.BadRequest('Email already registered');
    }
    if (!user.name) {
      throw new HttpErrors.BadRequest('Name is required for signup');
    }
    // Hash password
    user.password = await this.userRepository.hashPassword(user.password);

    return this.userRepository.create(user);
  }

  @post('/login')
  @response(200, {
    description: 'Login response',
    content: {'application/json': {schema: {type: 'object'}}},
  })
  async login(
    @requestBody({
      content: {
        'application/json': {
          schema: getModelSchemaRef(Auth, {
            title: 'UserLogin',
            exclude: ['id'],
          }),
        },
      },
    })
    creds: Auth,
  ): Promise<{token: string}> {
    const user = await this.userRepository.findOne({
      where: {email: creds.email},
    });

    if (!user) {
      throw new HttpErrors.Unauthorized('Invalid email or password');
    }

    const correct = await this.userRepository.comparePassword(
      creds.password,
      user.password,
    );

    if (!correct) {
      throw new HttpErrors.Unauthorized('Invalid email or password');
    }

    const userProfile: UserProfile = {
      [securityId]: user.id!,
      id: user.id,
      name: user.name,
      email: user.email,
    };

    const token = await this.jwtService.generateToken(userProfile);

    return {token};
  }

  @authenticate('jwt')
  @get('/me', {
    responses: {
      '200': {
        description: 'Return current user',
        content: {
          'application/json': {
            schema: {
              type: 'string',
            },
          },
        },
      },
    },
  })
  async whoAmI(
    @inject(SecurityBindings.USER)
    currentUserProfile: UserProfile,
  ): Promise<User> {
    return this.userRepository.findById(currentUserProfile[securityId]);
  }
}
