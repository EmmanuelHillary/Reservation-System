import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn, CreateDateColumn } from "typeorm";
import { Event } from "./Event";
import { User } from "./User";

@Entity({ name: "bookings" })
export class Booking {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "int", name: "event_id" })
  event_id!: number;

  @Column({ type: "varchar", name: "user_id" })
  user_id!: string;

  @CreateDateColumn({ name: "created_at" })
  created_at!: Date;

  @CreateDateColumn({ name: "updated_at" })
  updated_at!: Date;

  @ManyToOne(() => Event, (event: Event) => event.bookings)
  @JoinColumn({ name: "event_id" })
  event?: Event;

  @ManyToOne(() => User, (user: User) => user.bookings)
  @JoinColumn({ name: "user_id", referencedColumnName: "user_id" })
  user?: User;
}
