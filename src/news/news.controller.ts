import { Controller, Get, Inject, UseInterceptors } from "@nestjs/common";
import {
  CACHE_MANAGER,
  CacheInterceptor,
  CacheKey,
  CacheTTL,
} from "@nestjs/cache-manager";
import { Cache } from "cache-manager";
import { NewsService } from "./news.service";

@Controller("news")
export class NewsController {
  constructor(
    private readonly newsService: NewsService,
    @Inject(CACHE_MANAGER) private readonly cacheManager: Cache
  ) {}

  @Get()
  async news() {
    const cachedNews = await this.cacheManager.get("news");

    if (!cachedNews) {
      const { data } = await this.newsService.getNews();
      // { key: 'news', data: {}, ttl: 60 }
      await this.cacheManager.set("news", data, 60000);
      return data;
    }

    return cachedNews;
  }

  @Get("top-headlines")
  @UseInterceptors(CacheInterceptor)
  @CacheKey("top-headlines")
  @CacheTTL(60000)
  async topHeadlines() {
    const { data } = await this.newsService.getTopHeadlines();
    return data;
  }
}
