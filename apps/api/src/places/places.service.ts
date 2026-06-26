import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { PlaceType } from '@prisma/client';

function getDistanceM(lat1: number, lon1: number, lat2: number, lon2: number) {
  const R = 6371000;
  const f1 = (lat1 * Math.PI) / 180;
  const f2 = (lat2 * Math.PI) / 180;
  const df = ((lat2 - lat1) * Math.PI) / 180;
  const dl = ((lon2 - lon1) * Math.PI) / 180;
  const a = Math.sin(df / 2) ** 2 + Math.cos(f1) * Math.cos(f2) * Math.sin(dl / 2) ** 2;
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

@Injectable()
export class PlacesService {
  constructor(private prisma: PrismaService) {}

  async findNearby(lat: number, lon: number, type: PlaceType, radiusM: number) {
    // lat/lon daraja bo'yicha taxminiy bounding box
    const latDelta = radiusM / 111320;
    const lonDelta = radiusM / (111320 * Math.cos((lat * Math.PI) / 180));

    const places = await this.prisma.place.findMany({
      where: {
        type,
        status: 'approved',
        lat: { gte: lat - latDelta, lte: lat + latDelta },
        lon: { gte: lon - lonDelta, lte: lon + lonDelta },
      },
      include: {
        _count: { select: { ratings: true, comments: true } },
      },
    });

    return places
      .map((p) => ({
        ...p,
        distM: getDistanceM(lat, lon, p.lat, p.lon),
        ratingCount: p._count.ratings,
        commentCount: p._count.comments,
      }))
      .filter((p) => p.distM <= radiusM)
      .sort((a, b) => a.distM - b.distM);
  }
}
