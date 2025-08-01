import type { RedisClientOptions } from "redis";
import { redisStore } from "cache-manager-redis-yet";
import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { CacheModule } from "@nestjs/cache-manager";
import { NewsModule } from "./news/news.module";
import config from "./config";

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, load: [config] }),
    CacheModule.register<RedisClientOptions>({
      isGlobal: true,
      // store: 'memory' // default value
      store: redisStore,
      socket: {
        host: "localhost",
        port: 6379,
      },
    }),
    NewsModule,
  ],
})
export class AppModule {}
