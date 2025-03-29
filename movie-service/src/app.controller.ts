import { Controller, Get, Res } from '@nestjs/common';
import { AppService } from './app.service';
import { ConsulService } from './consul/consul.service';
import { Response } from 'express';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService, private consulService: ConsulService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('health')
  async getHealth(@Res() res: Response) {
    let result = await this.consulService.getConsul().catalog.service
      .nodes("MovieService")
      .catch((err) => {
        res.status(500).send("Error occured while discovering service");
      });
    let serviceNode = result[0];
    let serviceUrl = `http://${serviceNode.ServiceAddress}:${serviceNode.ServicePort}`;
    res.send(`Service discovered at: ${serviceUrl}`);
  }
}
