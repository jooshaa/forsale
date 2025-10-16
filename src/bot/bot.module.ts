import { Module } from '@nestjs/common';
import { BotService } from './bot.service';
import { BotUpdate } from './bot.update';
import { SequelizeModule } from '@nestjs/sequelize';
import { Bot } from './entities/bot.entity';
import { Cars } from './entities/bot.car';
import { CarsService } from './cars/car.service';
import { CarsUpdate } from './cars/car.update';



@Module({
  imports: [SequelizeModule.forFeature([Bot, Cars])],
  controllers: [],
  providers: [BotService,/*CarsService, CarsUpdate,*/ BotUpdate],
})
export class BotModule { }
