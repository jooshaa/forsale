import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Bot } from '../entities/bot.entity';
import { InjectBot } from 'nestjs-telegraf';
import { Context, Telegraf } from 'telegraf';
import {  Cars } from '../entities/bot.car';
import { BOT_NAME } from '../../app.constants';


@Injectable()
export class CarsService {
  constructor(
    @InjectModel(Bot) private readonly botModel: typeof Bot,
    @InjectModel(Cars) private readonly carModel: typeof Cars,
    @InjectBot(BOT_NAME) private readonly bot: Telegraf<Context>
  ) { }

  

}
