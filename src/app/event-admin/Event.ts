export default class Event {
  id!: number;
  name!: string;
  category!: string;
  type!: string;
  location!: string;
  date!: string;
  organizerId!: number;
  showtime!: string;
  format!: string;
  language!: string;
  tagline!: string;
  imageUrl?: string;

  constructor(
    id: number,
    name: string,
    category: string,
    type: string,
    location: string,
    date: string,
    organizerId: number,
    showtime: string,
    format: string,
    language: string,
    tagline: string,
    imageUrl?: string
  ) {
    this.id = id;
    this.name = name;
    this.category = category;
    this.type = type;
    this.location = location;
    this.date = date;
    this.organizerId = organizerId;
    this.showtime = showtime;
    this.format = format;
    this.language = language;
    this.tagline = tagline;
    this.imageUrl = imageUrl;
  }
}
