import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import Consul from 'consul';
import * as dotenv from 'dotenv';

@Injectable()
export class ConsulService implements OnModuleInit, OnModuleDestroy {
    private consul: Consul;

    constructor() {
        dotenv.config();
        this.consul = new Consul({
            host: 'localhost',
            port: 8500,
        });
    }

    onModuleInit() {
        this.registerService();
    }

    onModuleDestroy() {
        this.deRegisterService();
    }

    getConsul() {
        return this.consul;
    }

    async registerService() {
        await this.consul.agent.service.register({
            name: 'MovieService',
            address: process.env.HOST_NAME,
            port: Number(process.env.PORT),
            check: {
                name: 'MovieService',
                http: `http://${process.env.HOST_NAME}:${process.env.PORT}/health`,
                interval: '10s',
                timeout: '5s',
            },
        });
    }

    async deRegisterService() {
        console.log('Deregistering service...');
        await this.consul.agent.service.deregister('MovieService');
        console.log('Service Deregistered');
    }
}
