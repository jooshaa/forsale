import { Ctx, Start, Update } from "nestjs-telegraf";
import { BotService } from "../bot.service";
import { Context } from "telegraf";
import {  CarsService } from "./car.service";


@Update()
export class CarsUpdate {
  constructor(private readonly carsService: CarsService) { }

  @Start()
  async start(@Ctx() ctx: Context) {
    // await this.carsService.start(ctx)
  }
}