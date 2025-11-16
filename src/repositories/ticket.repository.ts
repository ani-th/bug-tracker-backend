import {inject, Getter} from '@loopback/core';
import {
  DefaultCrudRepository,
  repository,
  BelongsToAccessor,
} from '@loopback/repository';
import {CouchdbDataSource} from '../datasources';
import {Ticket, TicketRelations, User} from '../models';
import {UserRepository} from './user.repository';

export class TicketRepository extends DefaultCrudRepository<
  Ticket,
  typeof Ticket.prototype.id,
  TicketRelations
> {
  public readonly user: BelongsToAccessor<User, typeof Ticket.prototype.id>;

  constructor(
    @inject('datasources.couchdb') dataSource: CouchdbDataSource,
    @repository.getter('UserRepository')
    protected userRepositoryGetter: Getter<UserRepository>,
  ) {
    super(Ticket, dataSource);
    this.user = this.createBelongsToAccessorFor('user', userRepositoryGetter);
    this.registerInclusionResolver('user', this.user.inclusionResolver);
  }
}
