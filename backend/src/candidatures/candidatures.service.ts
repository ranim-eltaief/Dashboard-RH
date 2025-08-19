import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Candidature, CandidatureDocument } from './schemas/candidature.schema';
import { CreateCandidatureDto } from './dto/create-candidature.dto';
import { UpdateCandidatureDto } from './dto/update-candidature.dto';

@Injectable()
export class CandidaturesService {
  constructor(
    @InjectModel(Candidature.name) private candidatureModel: Model<CandidatureDocument>,
  ) {}

  async create(createDto: CreateCandidatureDto): Promise<Candidature> {
    const candidature = new this.candidatureModel(createDto);
    return candidature.save();
  }

  async findAll(): Promise<Candidature[]> {
    return this.candidatureModel.find().exec();
  }

  async findById(id: string): Promise<Candidature> {
    const candidature = await this.candidatureModel.findById(id).exec();
    if (!candidature) throw new NotFoundException('Candidature non trouvée');
    return candidature;
  }

  async findByOffre(offreId: string): Promise<Candidature[]> {
    return this.candidatureModel.find({ offreId }).exec();
  }

  async findByUser(userId: string): Promise<Candidature[]> {
    return this.candidatureModel.find({ userId }).exec();
  }

  async update(id: string, updateDto: UpdateCandidatureDto): Promise<Candidature> {
    const candidature = await this.candidatureModel.findByIdAndUpdate(id, updateDto, { new: true }).exec();
    if (!candidature) throw new NotFoundException('Candidature non trouvée');
    return candidature;
  }

  async remove(id: string): Promise<void> {
    const result = await this.candidatureModel.findByIdAndDelete(id).exec();
    if (!result) throw new NotFoundException('Candidature non trouvée');
  }
}

