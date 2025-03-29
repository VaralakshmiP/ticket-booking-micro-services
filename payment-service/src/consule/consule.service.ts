import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import Consul from "consul";
import * as dotenv from 'dotenv';

@Injectable()
export class ConsulService implements OnModuleInit, OnModuleDestroy {

    private consul: Consul;

    constructor() {
        dotenv.config();
        this.consul = new Consul({
            host: "localhost", port: 8500
        });
    }

    async onModuleInit(){
        await this.registerService();
    }

    async onModuleDestroy() {
        await this.deRegisterService();
    }

    getConsul(){
        return this.consul;
    }

    async registerService() {
        await this.consul.agent.service.register({
            name: "PaymentService",
            address: process.env.HOST_NAME,
            port: parseInt(process.env.PORT as string),
            check: {
                name: 'PaymentService',
                http: `http://${process.env.HOST_NAME}:${process.env.PORT}/health`,
                interval: "10s",
                timeout: "5s"
            }
        })
    }

    async deRegisterService(){
        console.log('Deregistering service...');
        await this.consul.agent.service.deregister("BookingService");
        console.log('Service Deregistered');
    }
}