import { Injectable, OnModuleInit } from '@nestjs/common';
import { KafkaClient, Consumer } from 'kafka-node';

@Injectable()
export class KafkaService implements OnModuleInit {
  private client: KafkaClient;
  private consumer: Consumer;
  constructor() {
    this.client = new KafkaClient({ kafkaHost: 'localhost:9092' });
    this.consumer = new Consumer(
      this.client,
      [{ topic: 'myBookings', partition: 0 }],
      { autoCommit: true },
    );
  }

  onModuleInit() {
    this.consumer.on('message', (message) => {
      console.log(
        'Topic:',
        message.topic,
        'Received message from kafka:',
        message.value,
      );
    });

    this.consumer.on('error', (err) => {
      console.log('err ======', err);
    });
  }
}
