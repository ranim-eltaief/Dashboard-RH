import { Controller, Get, Post, Body, Param, Put, Delete } from '@nestjs/common';
import { OffresService } from './offres.service';
import { OffreDto } from './dto/offre.dto';
import { Offre } from './schema/offre.schema';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';

@ApiTags('offres')
@Controller('offres')
export class OffresController {
  constructor(private readonly offresService: OffresService) {}

  @Post()
  @ApiOperation({ summary: 'Créer une nouvelle offre' })
  @ApiResponse({ status: 201, description: 'Offre créée avec succès', type: Offre })
  async create(@Body() offreDto: OffreDto): Promise<Offre> {
    return this.offresService.create(offreDto);
  }

  @Get()
  @ApiOperation({ summary: 'Récupérer toutes les offres' })
  @ApiResponse({ status: 200, description: 'Liste des offres', type: [Offre] })
  async findAll(): Promise<Offre[]> {
    return this.offresService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Récupérer une offre par ID' })
  @ApiResponse({ status: 200, description: 'Offre trouvée', type: Offre })
  async findOne(@Param('id') id: string): Promise<Offre> {
    return this.offresService.findOne(id);
  }

  @Put(':id')
  @ApiOperation({ summary: 'Mettre à jour une offre' })
  @ApiResponse({ status: 200, description: 'Offre mise à jour', type: Offre })
  async update(@Param('id') id: string, @Body() offreDto: OffreDto): Promise<Offre> {
    return this.offresService.update(id, offreDto);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer une offre' })
  @ApiResponse({ status: 200, description: 'Offre supprimée' })
  async remove(@Param('id') id: string): Promise<void> {
    return this.offresService.remove(id);
  }
}

