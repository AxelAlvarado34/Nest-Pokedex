import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { Document } from "mongoose";

@Schema()
export class Pokemon extends Document {
    // id: string -> MongoDB lo asigna

    @Prop({
        unique: true,
        index: true
    })
    name!: string;

    @Prop({
        unique: true,
        index: true
    })
    no!: number;
}

//Exportando el Schema
export const PokemonSchema = SchemaFactory.createForClass(Pokemon);
