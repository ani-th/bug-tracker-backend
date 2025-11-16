import {Entity, model, property, belongsTo} from '@loopback/repository';
import {User} from './user.model';

@model()
export class Ticket extends Entity {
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
  title: string;

  @property({
    type: 'string',
    required: true,
    jsonSchema: {
      enum: ['Low', 'Medium', 'High', 'Critical'],
    },
  })
  priority: string;

  @property({
    type: 'string',
    required: true,
    jsonSchema: {
      enum: ['Open', 'In Progress', 'Resolved', 'Closed'],
    },
  })
  status: string;

  @property({
    type: 'string',
  })
  description?: string;

  @property({
    type: 'array',
    itemType: 'string',
  })
  tags?: string[];

  @belongsTo(() => User)
  userId: string;

  constructor(data?: Partial<Ticket>) {
    super(data);
  }
}

export interface TicketRelations {
  // describe navigational properties here
  user?: User;
}

export type TicketWithRelations = Ticket & TicketRelations;
