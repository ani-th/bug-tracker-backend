import {Entity, model, property} from '@loopback/repository';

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
    required: true,
  })
  userId: string;

  @property({
    type: 'string',
  })
  description?: string;

  @property({
    type: 'array',
    itemType: 'string',
    jsonSchema: {
      items: {
        enum: ['Bug', 'Feature', 'Documentation', 'Enhancement', 'Question', 'Frontend', 'Backend', 'API', 'UI', 'UX'],
      },
      uniqueItems: true,
    },
  })
  tags?: string[];


  constructor(data?: Partial<Ticket>) {
    super(data);
  }
}

export interface TicketRelations {
  // describe navigational properties here
}

export type TicketWithRelations = Ticket & TicketRelations;
