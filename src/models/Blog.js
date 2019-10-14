const mongoose = require('mongoose');
const { Schema } = mongoose;

const Blog = new Schema({
  title:{
    type:String,
    require:[true,'El titulo del post es obligatorio']
  },
  author:{
    type:String,
    default:'Genaro Pretill',
  },
  date: {
    type: Number,
    default: Date.now
  },
  description: {
    type: String,
    require: [true, 'La descripción del post es obligatorio']
  },
  content:{
    type: String,
    require: [true, 'El contenido del post es obligatorio']
  },
  category:{
    type: String,
    require: [true, 'La categoria del post es obligatorio']
  },
  link:String,
  views: {
    type: Number,
    default: 0
  },
  imageURL:String,
  public_id:{
    type: String,
    unique:true
  }
});

module.exports = mongoose.model('Blog', Blog);