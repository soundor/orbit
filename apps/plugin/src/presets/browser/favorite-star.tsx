import { Star } from '@soundor/icons/lucide';

export function FavoriteStar({
  size,
  color,
  favorite,
}: {
  size: number;
  color: string;
  favorite: boolean;
}) {
  return (
    <Star size={size} color={color} strokeWidth={favorite ? 2.75 : 1.75} />
  );
}
