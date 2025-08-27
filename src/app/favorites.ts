import { FavoritesService } from "./favorites-service"
import { ProductsService } from "./products-service"

export default function favoritesFactory(isFavorite: boolean) {
    return () => {
        if (isFavorite) {
            return new FavoritesService()
        }
        return new ProductsService()
    }
}