
export interface ServiceJson {
    id?: number;
    textHeader?: any ;
    textHeaderSub?: any;
    textSub?: any;
    title?: any;
    image?: string;
    showText?: boolean;
}

export type ViewSchema = ServiceJson[];