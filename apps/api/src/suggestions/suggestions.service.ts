import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { PlaceStatus, PlaceType } from '@prisma/client';

@Injectable()
export class SuggestionsService {
  constructor(private prisma: PrismaService) {}

  create(dto: { type: PlaceType; name: string; note?: string; lat?: number; lon?: number }) {
    return this.prisma.suggestion.create({ data: dto });
  }

  findAll() {
    return this.prisma.suggestion.findMany({ orderBy: { createdAt: 'desc' } });
  }

  async updateStatus(id: number, status: PlaceStatus) {
    const suggestion = await this.prisma.suggestion.update({
      where: { id },
      data: { status },
    });

    // Tasdiqlangan bo'lsa places jadvaliga qo'shish
    if (status === 'approved' && suggestion.lat && suggestion.lon) {
      await this.prisma.place.create({
        data: {
          type: suggestion.type,
          name: suggestion.name,
          lat: suggestion.lat,
          lon: suggestion.lon,
          status: 'approved',
        },
      });
    }

    return suggestion;
  }
}
