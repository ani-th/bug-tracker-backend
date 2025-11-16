import {
  Count,
  CountSchema,
  Filter,
  repository,
  Where,
} from '@loopback/repository';
import {
  get,
  getModelSchemaRef,
  param,
  response,
} from '@loopback/rest';
import {User, Ticket} from '../models';
import {TicketRepository, UserRepository} from '../repositories';
import {SecurityBindings, securityId, UserProfile} from '@loopback/security';
import {inject} from '@loopback/core';
import {authenticate} from '@loopback/authentication';

export class UserTicketController {
  constructor(
    @repository(UserRepository) protected userRepository: UserRepository,
    @repository(TicketRepository) protected ticketRepository: TicketRepository,
  ) {}

  @authenticate('jwt')
  @get('/users/tickets', {
    responses: {
      '200': {
        description: 'Array of User has many Ticket',
        content: {
          'application/json': {
            schema: {type: 'array', items: getModelSchemaRef(Ticket)},
          },
        },
      },
    },
  })
  async find(
    @inject(SecurityBindings.USER)
    currentUserProfile: UserProfile,
    @param.query.object('filter') filter?: Filter<Ticket>,
  ): Promise<Ticket[]> {
    return this.userRepository
      .tickets(currentUserProfile[securityId])
      .find(filter);
  }

  @authenticate('jwt')
  @get('/users/tickets/count')
  @response(200, {
    description: 'User model count',
    content: {'application/json': {schema: CountSchema}},
  })
  async count(
    @inject(SecurityBindings.USER)
    currentUserProfile: UserProfile,
    @param.where(User) where?: Where<User>,
  ): Promise<Count> {
    const userId = currentUserProfile[securityId];
    const whereWithUser = {...where, userId};

    return this.ticketRepository.count(whereWithUser);
  }
}
