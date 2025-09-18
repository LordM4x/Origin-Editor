export interface Badge {
    type: BadgeType;
    sprite: string; //Identifier of the texture to use as the badge icon
    text: string;
}

export enum BadgeType {
    sprite = "origins:sprite",
    recipe = "origins:recipe",
    suffix = "origins:suffix",
    prefix = "origins:prefix",
    keybind = "origins:keybind",
}