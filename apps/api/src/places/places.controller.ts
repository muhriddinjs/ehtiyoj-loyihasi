import { Controller, Get, Query, ParseFloatPipe, ParseEnumPipe } from '@nestjs/common';
import { PlacesService } from './places.service';
import { PlaceType } from '@prisma/client';

@Controller('places')
export class PlacesController {
  constructor(private readonly placesService: PlacesService) {}

  @Get()
  findNearby(
    @Query('lat', ParseFloatPipe) lat: number,
    @Query('lon', ParseFloatPipe) lon: number,
    @Query('type', new ParseEnumPipe(PlaceType)) type: PlaceType,
    @Query('radius') radius = '5000',
  ) {
    return this.placesService.findNearby(lat, lon, type, parseInt(radius));
  }
}
