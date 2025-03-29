import { Injectable, OnModuleInit } from '@nestjs/common';
import { Producer, KafkaClient } from 'kafka-node';
@Injectable()
export class KafkaService implements OnModuleInit {
  private client: KafkaClient;
  private producer: Producer;
  constructor() {
    this.client = new KafkaClient({ kafkaHost: 'localhost:9092' });
    this.producer = new Producer(this.client);
  }

  onModuleInit() {
    this.producer.on('ready', () => {
      console.log('kafka producer is ready');
    });

    this.producer.on('error', (err) => {
      console.log(err);
    });
  }

  async sendMessage(topic: string, message: string) {
    const payload = [{ topic, messages: message, partition: 0 }];

    return new Promise((resolve, reject) => {
      this.producer.send(payload, (err, data) => {
        if (err) {
          console.log('Error while sending the message', err);
          reject(new Error(err));
        } else {
          console.log('Message sent to kafka');
          resolve(data);
        }
      });
    });
  }
}
