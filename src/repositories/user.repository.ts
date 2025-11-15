import {inject, Getter} from '@loopback/core';
import {DefaultCrudRepository, repository, HasManyRepositoryFactory} from '@loopback/repository';
import {CouchdbDataSource} from '../datasources';
import {User, UserRelations, Ticket} from '../models';
import {TicketRepository} from './ticket.repository';

export class UserRepository extends DefaultCrudRepository<
  User,
  typeof User.prototype.id,
  UserRelations
> {

  public readonly tickets: HasManyRepositoryFactory<Ticket, typeof User.prototype.id>;

  constructor(
    @inject('datasources.couchdb') dataSource: CouchdbDataSource, @repository.getter('TicketRepository') protected ticketRepositoryGetter: Getter<TicketRepository>,
  ) {
    super(User, dataSource);
    this.tickets = this.createHasManyRepositoryFactoryFor('tickets', ticketRepositoryGetter,);
    this.registerInclusionResolver('tickets', this.tickets.inclusionResolver);
  }
}
