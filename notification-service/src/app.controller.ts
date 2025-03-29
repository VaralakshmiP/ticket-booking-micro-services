import { Controller, Get, Res } from '@nestjs/common';
import { AppService } from './app.service';
import { ConsulService } from './consul/consul.service';
import { Response } from 'express';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService, private consul: ConsulService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('health')
  async getHealth(@Res() res: Response) {
    const result = await this.consul.getConsul().catalog.service.nodes("NotificationService")
      .catch((err) => {
        res.status(500).send("Error while discovering service")
      })
    const serviceNode = result[0];
    const serviceUrl = `http://${serviceNode.ServiceAddress}:${serviceNode.ServicePort}/health`;
    res.status(200).send(`Service is healthy, you can access it via ${serviceUrl}`);
  }
}
