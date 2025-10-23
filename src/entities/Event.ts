import { Entity, PrimaryGeneratedColumn, Column, OneToMany, CreateDateColumn, } from "typeorm";
import { Booking } from "./Booking";

@Entity({ name: "events" })
export class Event {
  @PrimaryGeneratedColumn()
  id!: number;

  @Column({ type: "varchar", unique: true })
  name!: string;

  @Column({ type: "int", name: "total_seats" })
  total_seats!: number;

  @OneToMany(() => Booking, (booking: Booking) => booking.event)
  bookings?: Booking[];

  @CreateDateColumn({ name: "created_at" })
  created_at!: Date;

  @CreateDateColumn({ name: "updated_at" })
  updated_at!: Date;
}
