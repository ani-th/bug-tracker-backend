import {Entity, model, property, hasMany} from '@loopback/repository';
import {Ticket} from './ticket.model';

@model()
export class User extends Entity {
  @property({
    type: 'string',
    id: true,
    generated: true,
  })
  id?: string;

  @property({
    type: 'string',
    required: true,
  })
  name: string;

  @property({
    type: 'string',
    required: true,
  })
  email: string;

  @property({
    type: 'string',
    required: true,
    hidden: true,
  })
  password: string;

  @hasMany(() => Ticket)
  tickets: Ticket[];

  constructor(data?: Partial<User>) {
    super(data);
  }
}

export interface UserRelations {
  // describe navigational properties here
  tickets?: Ticket[];
}

export type UserWithRelations = User & UserRelations;
