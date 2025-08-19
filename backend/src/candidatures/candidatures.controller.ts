import { Body, Controller, Delete, Get, Param, Patch, Post } from '@nestjs/common';
import { ApiTags, ApiOperation  } from '@nestjs/swagger';
import { CandidaturesService } from './candidatures.service';
import { CreateCandidatureDto } from './dto/create-candidature.dto';
import { UpdateCandidatureDto } from './dto/update-candidature.dto';



@ApiTags('Candidatures')
@Controller('candidatures')
export class CandidaturesController {
  constructor(private readonly candidaturesService: CandidaturesService) {}

  // POST /candidatures
  @Post()
  @ApiOperation({ summary: 'Créer une nouvelle candidature' })
  create(@Body() createDto: CreateCandidatureDto) {
    return this.candidaturesService.create(createDto);
  }

  // GET /candidatures
  @Get()
  @ApiOperation({ summary: 'Récupérer toutes les candidatures' })
  findAll() {
    return this.candidaturesService.findAll();
  }

  // GET /candidatures/:id
  @Get(':id')
  @ApiOperation({ summary: 'Récupérer une candidature par son ID' })
  findOne(@Param('id') id: string) {
    return this.candidaturesService.findById(id);
  }

  // GET /candidatures/offre/:offreId
  @Get('offre/:offreId')
  @ApiOperation({ summary: 'Lister les candidatures liées à une offre donnée' })
  findByOffre(@Param('offreId') offreId: string) {
    return this.candidaturesService.findByOffre(offreId);
  }

  // GET /candidatures/user/:userId
  @Get('user/:userId')
  @ApiOperation({ summary: 'Lister les candidatures envoyées par un utilisateur' })
  findByUser(@Param('userId') userId: string) {
    return this.candidaturesService.findByUser(userId);
  }

  // PATCH /candidatures/:id
  @Patch(':id')
  @ApiOperation({ summary: 'Mettre à jour une candidature existante' })
  update(@Param('id') id: string, @Body() updateDto: UpdateCandidatureDto) {
    return this.candidaturesService.update(id, updateDto);
  }

  // DELETE /candidatures/:id
  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer une candidature' })
  remove(@Param('id') id: string) {
    return this.candidaturesService.remove(id);
  }
}
