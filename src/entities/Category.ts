import { Column, Entity, PrimaryGeneratedColumn, ManyToMany, OneToMany } from 'typeorm';
import { User } from './User';
import { Occurrence } from './Occurrence';

@Entity('categories')
export class Category {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column()
  name!: string;

  @ManyToMany(() => User, users => users.categories)
  users!: User[];

  @OneToMany(() => Occurrence, occurrences => occurrences.category)
  occurrence!: Occurrence[];
}
