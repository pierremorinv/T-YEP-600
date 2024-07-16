export default interface Event {
    /** URL de l'image de l'événement */
    imageUrl: string;
    /** Date de l'événement au format ISO 8601 (YYYY-MM-DD) */
    date: string;
    /** Titre de l'événement */
    title: string;
    /** Heure de l'événement, par exemple '14:00' */
    time: string;
    /** Lieu de l'événement */
    location: string;
    /** Description de l'événement */
    description?: string;
    /** Lien vers la page de l'événement */
    eventUrl?: string;
    /** Tags associés à l'événement */
    tags?: string[];
    /** Indicateur si l'événement est en ligne ou en personne */
    isOnline?: boolean;
}
  