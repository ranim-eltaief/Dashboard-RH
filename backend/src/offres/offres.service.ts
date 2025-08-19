import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Offre, OffreDocument } from './schema/offre.schema';
import { OffreDto } from './dto/offre.dto';

@Injectable()
export class OffresService {
  constructor(@InjectModel(Offre.name) private offreModel: Model<OffreDocument>) {}

  async create(offreDto: OffreDto): Promise<Offre> {
    const createdOffre = new this.offreModel(offreDto);
    return createdOffre.save();
  }

  async findAll(): Promise<Offre[]> {
    return this.offreModel.find().exec();
  }

  async findOne(id: string): Promise<Offre> {
    const offre = await this.offreModel.findById(id).exec();
    if (!offre) {
      throw new NotFoundException(`Offre avec id ${id} non trouvée`);
    }
    return offre;
  }

  async update(id: string, offreDto: OffreDto): Promise<Offre> {
    const updatedOffre = await this.offreModel.findByIdAndUpdate(id, offreDto, { new: true }).exec();
    if (!updatedOffre) {
      throw new NotFoundException(`Offre avec id ${id} non trouvée`);
    }
    return updatedOffre;
  }

  async remove(id: string): Promise<void> {
    const result = await this.offreModel.findByIdAndDelete(id).exec();
    if (!result) {
      throw new NotFoundException(`Offre avec id ${id} non trouvée`);
    }
  }
}

