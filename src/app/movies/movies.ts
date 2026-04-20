export class Movies {
    // Accidentalmente nombré todo Movies en vez de Series
    id: number;
    name: string;
    channel: string;
    seasons: number;
    description: string;
    page_link: string;
    image_link: string; 

    // Constructor
    constructor(id: number, name: string, channel: string, seasons: number, description: string, page_link: string, image_link: string) {
        this.id = id;
        this.name = name;
        this.channel = channel;
        this.seasons = seasons;
        this.description = description;
        this.page_link = page_link;
        this.image_link = image_link;
    }
}
