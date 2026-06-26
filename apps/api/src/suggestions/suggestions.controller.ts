import { Controller, Get, Post, Body, Param, Patch, ParseIntPipe } from '@nestjs/common';
import { SuggestionsService } from './suggestions.service';
import { PlaceStatus, PlaceType } from '@prisma/client';

class CreateSuggestionDto {
  type: PlaceType;
  name: string;
  note?: string;
  lat?: number;
  lon?: number;
}

@Controller('suggestions')
export class SuggestionsController {
  constructor(private readonly suggestionsService: SuggestionsService) {}

  @Post()
  create(@Body() dto: CreateSuggestionDto) {
    return this.suggestionsService.create(dto);
  }

  @Get()
  findAll() {
    return this.suggestionsService.findAll();
  }

  @Patch(':id/status')
  updateStatus(
    @Param('id', ParseIntPipe) id: number,
    @Body('status') status: PlaceStatus,
  ) {
    return this.suggestionsService.updateStatus(id, status);
  }
}
