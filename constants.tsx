
import React from 'react';
import { Product } from './types';

export const WHATSAPP_NUMBER = '+22897781257'; // Replace with the actual number

// SVG Icons (Heroicons) - Updated to accept className prop
interface IconProps {
    className?: string;
}

export function DefaultCategoryIcon({ className = "h-5 w-5" }: IconProps) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M17.707 9.293a1 1 0 010 1.414l-7 7a1 1 0 01-1.414 0l-7-7A.997.997 0 012 10V5a1 1 0 011-1h14a1 1 0 011 1v4.293zM5 6a1 1 0 100 2 1 1 0 000-2z" clipRule="evenodd" /></svg>
    )
}
function TrophyIcon({ className = "h-5 w-5" }: IconProps) {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor"><path d="M11.3 2.043A1 1 0 0010 1.5H4a1 1 0 00-1 1v11a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1V6.118a1 1 0 00-.293-.707l-3.414-3.414a1 1 0 00-.707-.293zM9 4a1 1 0 012 0v1.5a.5.5 0 01-1 0V4z" /></svg>
    )
}
function ShirtIcon({ className = "h-5 w-5" }: IconProps) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor"><path d="M5.5 3.5A1.5 1.5 0 017 2h6a1.5 1.5 0 011.5 1.5v2.375a.75.75 0 01-1.5 0V4H7v1.875a.75.75 0 01-1.5 0V3.5zM6.5 9.75a.75.75 0 00-1.5 0v4.5a.75.75 0 001.5 0v-4.5zM13.5 9.75a.75.75 0 00-1.5 0v4.5a.75.75 0 001.5 0v-4.5z" /><path fillRule="evenodd" d="M3 6a2 2 0 012-2h10a2 2 0 012 2v8a2 2 0 01-2-2H5a2 2 0 01-2-2V6zm2-1a1 1 0 00-1 1v8a1 1 0 001 1h10a1 1 0 001-1V6a1 1 0 00-1-1H5z" clipRule="evenodd" /></svg>
    )
}
function StarIcon({ className = "h-5 w-5" }: IconProps) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
    )
}
function SparklesIcon({ className = "h-5 w-5" }: IconProps) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M12 9.5l.943 1.916L15 12l-2.057.584L12 14.5l-.943-1.916L9 12l2.057-.584L12 9.5z" /><path strokeLinecap="round" strokeLinejoin="round" d="M19.485 19.485L18 18m1.485-1.485L18 18m0 0l-1.485 1.485M18 18l1.485-1.485M6 6l1.414-1.414M6 6l-1.414 1.414M6 6l-1.414-1.414M6 6l1.414 1.414" /><path strokeLinecap="round" strokeLinejoin="round" d="M4 12l-2 0M22 12l-2 0M12 4V2M12 22v-2" /></svg>
    )
}
function BasketballIcon({ className = "h-5 w-5" }: IconProps) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM5.5 10a4.5 4.5 0 115.352-4.146.5.5 0 00-.707.707A3.5 3.5 0 105.5 10zm4.5 4.5a4.5 4.5 0 01-5.352-4.146.5.5 0 00.707.707A3.5 3.5 0 0010 13.5z" clipRule="evenodd" /></svg>
    )
}
function EquipmentIcon({ className = "h-5 w-5" }: IconProps) {
    return (
      <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M9.243 3.03a1 1 0 01.757 1.628l-3.23 6.098a1 1 0 01-1.628-.757L8.37 3.79a1 1 0 01.874-.76zM12.43 9.39a1 1 0 011.628.757l-3.23 6.098a1 1 0 01-1.628-.757l3.23-6.098z" clipRule="evenodd" /><path d="M5 10a1 1 0 011-1h8a1 1 0 110 2H6a1 1 0 01-1-1z" /></svg>
    )
}

export const INITIAL_CATEGORIES: { name: string; icon: React.ReactElement<IconProps> }[] = [
    { name: 'Tous', icon: <TrophyIcon /> },
    { name: 'Maillots', icon: <ShirtIcon /> },
    { name: 'Maillots Rares', icon: <StarIcon /> },
    { name: 'Crampons', icon: <SparklesIcon />},
    { name: 'Basket', icon: <BasketballIcon /> },
    { name: 'Équipements', icon: <EquipmentIcon /> },
];

export const INITIAL_PRODUCTS: Product[] = [
    // 20 Maillots
    { id: 1, name: 'Maillot Domicile Real Madrid 24/25', description: 'Version joueur, technologie HEAT.RDY', price: 15000, imageUrl: 'https://i.ibb.co/hK7807p/real-madrid-24-25.jpg', category: 'Maillots' },
    { id: 2, name: 'Maillot Extérieur FC Barcelone 24/25', description: 'Design audacieux, confort optimal', price: 14000, promoPrice: 12500, promoActive: true, imageUrl: 'https://i.ibb.co/fnyx67q/barca-away-24-25.webp', category: 'Maillots' },
    { id: 3, name: 'Maillot Third PSG 24/25', description: 'Collection Jordan, style urbain', price: 16000, imageUrl: 'https://i.ibb.co/GcPZkP4/psg-third-24-25.webp', category: 'Maillots' },
    { id: 4, name: 'Maillot Domicile Liverpool 24/25', description: 'Technologie Dri-FIT ADV', price: 14500, imageUrl: 'https://i.ibb.co/YhYp0ff/liverpool-home-24-25.webp', category: 'Maillots' },
    { id: 5, name: 'Maillot Domicile Man United 24/25', description: 'Le rouge iconique des Red Devils', price: 14500, imageUrl: 'https://i.ibb.co/8Yj214z/man-utd-home-24-25.webp', category: 'Maillots' },
    { id: 6, name: 'Maillot Extérieur Bayern Munich 24/25', description: 'Inspiré de l\'architecture bavaroise', price: 14000, promoPrice: 12000, promoActive: true, imageUrl: 'https://i.ibb.co/HhzQ2xW/bayern-away-24-25.webp', category: 'Maillots' },
    { id: 7, name: 'Maillot Domicile Juventus 24/25', description: 'Les rayures noires et blanches', price: 14000, imageUrl: 'https://i.ibb.co/L6kK7Yy/juventus-home-24-25.webp', category: 'Maillots' },
    { id: 8, name: 'Maillot Domicile AC Milan 24/25', description: 'Rossonero pour la vie', price: 13500, imageUrl: 'https://i.ibb.co/Jq0Mb4p/ac-milan-home-24-25.webp', category: 'Maillots' },
    { id: 9, name: 'Maillot Domicile Arsenal 24/25', description: 'Le canon des Gunners', price: 14500, promoPrice: 13000, promoActive: true, imageUrl: 'https://i.ibb.co/N1cDL5m/arsenal-home-24-25.webp', category: 'Maillots' },
    { id: 10, name: 'Maillot Domicile Man City 24/25', description: 'Le bleu ciel des champions', price: 15000, imageUrl: 'https://i.ibb.co/3kM00M1/mancity-home-24-25.webp', category: 'Maillots' },
    { id: 11, name: 'Maillot Domicile Chelsea 24/25', description: 'Le bleu de Stamford Bridge', price: 14000, imageUrl: 'https://i.ibb.co/P9gLnsF/chelsea-home-24-25.webp', category: 'Maillots' },
    { id: 12, name: 'Maillot Domicile B. Dortmund 24/25', description: 'Le mur jaune', price: 13500, imageUrl: 'https://i.ibb.co/Xz91W3n/dortmund-home-24-25.webp', category: 'Maillots' },
    { id: 13, name: 'Maillot Domicile Inter Milan 24/25', description: 'Nerazzurri, les couleurs de Milan', price: 13500, promoPrice: 11500, promoActive: true, imageUrl: 'https://i.ibb.co/j3q98vG/inter-home-24-25.webp', category: 'Maillots' },
    { id: 14, name: 'Maillot Domicile Atlético Madrid 24/25', description: 'Rojiblancos, l\'esprit du Cholo', price: 13000, imageUrl: 'https://i.ibb.co/zH9VpXw/atletico-home-24-25.jpg', category: 'Maillots' },
    { id: 15, name: 'Maillot Domicile Ajax Amsterdam 24/25', description: 'Le style et l\'histoire', price: 13000, imageUrl: 'https://i.ibb.co/b3hK5P3/ajax-home-24-25.webp', category: 'Maillots' },
    { id: 16, name: 'Maillot OM Domicile 24/25', description: 'Droit au but', price: 12500, imageUrl: 'https://i.ibb.co/wY3M4mS/om-home-24-25.webp', category: 'Maillots' },
    { id: 17, name: 'Maillot OL Domicile 24/25', description: 'Entre Rhône et Saône', price: 12500, promoPrice: 11000, promoActive: true, imageUrl: 'https://i.ibb.co/dKqYtG9/lyon-home-24-25.webp', category: 'Maillots' },
    { id: 18, name: 'Maillot Domicile Tottenham 24/25', description: 'Le blanc des Spurs', price: 14000, imageUrl: 'https://i.ibb.co/9V52Vw1/tottenham-home-24-25.webp', category: 'Maillots' },
    { id: 19, name: 'Maillot Domicile Benfica 24/25', description: 'L\'aigle de Lisbonne', price: 13000, imageUrl: 'https://i.ibb.co/X4K2q8w/benfica-home-24-25.webp', category: 'Maillots' },
    { id: 20, name: 'Maillot Domicile AS Roma 24/25', description: 'La magie de la ville éternelle', price: 13500, imageUrl: 'https://i.ibb.co/R9m4Vhd/roma-home-24-25.webp', category: 'Maillots' },
    
    // 20 Maillots Rares
    { id: 21, name: 'Maillot France 1998 Zidane', description: 'La première étoile, un maillot de légende', price: 25000, imageUrl: 'https://i.ibb.co/8Yj00Gv/france-98.webp', category: 'Maillots Rares' },
    { id: 22, name: 'Maillot Brésil 2002 Ronaldo R9', description: 'Le Fenomeno au sommet du monde', price: 28000, promoPrice: 25000, promoActive: true, imageUrl: 'https://i.ibb.co/Smm5QzM/brazil-2002.webp', category: 'Maillots Rares' },
    { id: 23, name: 'Maillot AC Milan 2007 Kaka', description: 'Vainqueur de la Ligue des Champions', price: 22000, imageUrl: 'https://i.ibb.co/4S9nL4b/milan-2007.webp', category: 'Maillots Rares' },
    { id: 24, name: 'Maillot Liverpool 2005 Gerrard', description: 'Le miracle d\'Istanbul', price: 24000, imageUrl: 'https://i.ibb.co/JjgqXfY/liverpool-2005.webp', category: 'Maillots Rares' },
    { id: 25, name: 'Maillot Argentine 1986 Maradona', description: 'La main de Dieu et le but du siècle', price: 35000, imageUrl: 'https://i.ibb.co/yQhL22p/argentina-86.webp', category: 'Maillots Rares' },
    { id: 26, name: 'Maillot Real Madrid 2002 Figo', description: 'L\'ère des Galactiques', price: 23000, promoPrice: 20000, promoActive: true, imageUrl: 'https://i.ibb.co/gP17rWv/real-2002.webp', category: 'Maillots Rares' },
    { id: 27, name: 'Maillot Man United 1999 Beckham', description: 'Le triplé historique', price: 26000, imageUrl: 'https://i.ibb.co/c1tPQLv/manutd-99.webp', category: 'Maillots Rares' },
    { id: 28, name: 'Maillot Arsenal Invincibles 2004 Henry', description: 'Invaincus toute une saison', price: 27000, imageUrl: 'https://i.ibb.co/b38rTf3/arsenal-2004.webp', category: 'Maillots Rares' },
    { id: 29, name: 'Maillot Inter Milan 2010 Milito', description: 'Le triplé de Mourinho', price: 22000, imageUrl: 'https://i.ibb.co/YyY2dTS/inter-2010.webp', category: 'Maillots Rares' },
    { id: 30, name: 'Maillot Pays-Bas 1988 Van Basten', description: 'La volée légendaire', price: 28000, imageUrl: 'https://i.ibb.co/v4tN5zW/holland-88.webp', category: 'Maillots Rares' },
    { id: 31, name: 'Maillot FC Barcelone 2009 Iniesta', description: 'Le sextuplé historique', price: 25000, promoPrice: 22500, promoActive: true, imageUrl: 'https://i.ibb.co/k5Dvzq9/barca-2009.webp', category: 'Maillots Rares' },
    { id: 32, name: 'Maillot Chelsea 2012 Drogba', description: 'Héros de la finale de Munich', price: 24000, imageUrl: 'https://i.ibb.co/djdjL7d/chelsea-2012.webp', category: 'Maillots Rares' },
    { id: 33, name: 'Maillot Juventus 1996 Del Piero', description: 'La Vieille Dame sur le toit de l\'Europe', price: 23000, imageUrl: 'https://i.ibb.co/tLWkH7d/juve-96.webp', category: 'Maillots Rares' },
    { id: 34, name: 'Maillot Allemagne 1990 Matthäus', description: 'Champions du monde en Italie', price: 26000, imageUrl: 'https://i.ibb.co/GHYW3D0/germany-90.webp', category: 'Maillots Rares' },
    { id: 35, name: 'Maillot Boca Juniors 2001 Riquelme', description: 'Le magicien de la Bombonera', price: 21000, imageUrl: 'https://i.ibb.co/jGGhQhV/boca-2001.webp', category: 'Maillots Rares' },
    { id: 36, name: 'Maillot Parma 1999 Buffon', description: 'Une équipe de rêve', price: 20000, promoPrice: 18000, promoActive: true, imageUrl: 'https://i.ibb.co/pZkQb9s/parma-99.webp', category: 'Maillots Rares' },
    { id: 37, name: 'Maillot Ajax 1995 Litmanen', description: 'La jeunesse dorée d\'Amsterdam', price: 24000, imageUrl: 'https://i.ibb.co/xL3kX3d/ajax-95.webp', category: 'Maillots Rares' },
    { id: 38, name: 'Maillot Lazio 2000 Verón', description: 'Le dernier Scudetto de la Lazio', price: 19000, imageUrl: 'https://i.ibb.co/Lg91f6c/lazio-2000.webp', category: 'Maillots Rares' },
    { id: 39, name: 'Maillot Dortmund 1997 Chapuisat', description: 'Vainqueur surprise de la LDC', price: 22000, imageUrl: 'https://i.ibb.co/Ld119T9/dortmund-97.webp', category: 'Maillots Rares' },
    { id: 40, name: 'Maillot Italie 2006 Totti', description: 'Champions du monde à Berlin', price: 25000, imageUrl: 'https://i.ibb.co/K2tZf3n/italy-2006.webp', category: 'Maillots Rares' },
    
    // 20 Crampons
    { id: 41, name: 'Nike Phantom Luna II Elite FG', description: 'Pour une précision dévastatrice', price: 35000, imageUrl: 'https://i.ibb.co/3zdvVwz/crampon-nike-phantom.webp', category: 'Crampons' },
    { id: 42, name: 'Adidas Predator Elite FT FG', description: 'Contrôle absolu, languette iconique', price: 38000, promoPrice: 35000, promoActive: true, imageUrl: 'https://i.ibb.co/8D9zKxS/crampon-adidas-predator.webp', category: 'Crampons' },
    { id: 43, name: 'Puma Future 7 Ultimate FG/AG', description: 'Agilité et créativité sans limites', price: 32000, imageUrl: 'https://i.ibb.co/Fk7Xv2H/crampon-puma-future.webp', category: 'Crampons' },
    { id: 44, name: 'Nike Mercurial Superfly 9 Elite', description: 'La vitesse à l\'état pur', price: 37000, imageUrl: 'https://i.ibb.co/d2x21fW/crampon-nike-mercurial.webp', category: 'Crampons' },
    { id: 45, name: 'Adidas Copa Pure 2 Elite+', description: 'Toucher de balle et confort inégalés', price: 34000, imageUrl: 'https://i.ibb.co/qD4Mh7N/crampon-adidas-copa.webp', category: 'Crampons' },
    { id: 46, name: 'New Balance Tekela v4+ Pro FG', description: 'Pour les artistes du jeu', price: 30000, promoPrice: 27000, promoActive: true, imageUrl: 'https://i.ibb.co/74gYqSj/crampon-nb-tekela.webp', category: 'Crampons' },
    { id: 47, name: 'Mizuno Morelia Neo IV Beta Japan', description: 'Le savoir-faire japonais, légèreté extrême', price: 45000, imageUrl: 'https://i.ibb.co/kHkhbH4/crampon-mizuno-morelia.webp', category: 'Crampons' },
    { id: 48, name: 'Nike Tiempo Legend 10 Elite FG', description: 'Cuir synthétique révolutionnaire', price: 33000, imageUrl: 'https://i.ibb.co/G7FvQYk/crampon-nike-tiempo.webp', category: 'Crampons' },
    { id: 49, name: 'Adidas X Crazyfast.1 FG', description: 'Dépassez vos adversaires', price: 36000, imageUrl: 'https://i.ibb.co/zZfPCLs/crampon-adidas-x.webp', category: 'Crampons' },
    { id: 50, name: 'Puma King Ultimate FG/AG', description: 'L\'héritage modernisé', price: 29000, promoPrice: 25000, promoActive: true, imageUrl: 'https://i.ibb.co/jZ6pXyr/crampon-puma-king.webp', category: 'Crampons' },
    { id: 51, name: 'Under Armour Shadow Elite 2', description: 'Légèreté et réactivité', price: 28000, imageUrl: 'https://i.ibb.co/VMyLd7M/crampon-ua-shadow.webp', category: 'Crampons' },
    { id: 52, name: 'Nike Phantom Vision 2 Pro DF', description: 'Contrôle et précision', price: 25000, imageUrl: 'https://i.ibb.co/5672w0s/crampon-phantom-vision.jpg', category: 'Crampons' },
    { id: 53, name: 'Adidas Nemeziz 19.1 FG', description: 'Agilité et torsion maximales', price: 27000, imageUrl: 'https://i.ibb.co/sKkG2z0/crampon-nemeziz.webp', category: 'Crampons' },
    { id: 54, name: 'Lotto Solista 100 III Gravity', description: 'Confort et légèreté italiens', price: 24000, imageUrl: 'https://i.ibb.co/tM5B13Q/crampon-lotto.webp', category: 'Crampons' },
    { id: 55, name: 'Diadora Brasil Made in Italy FG', description: 'L\'élégance du cuir italien', price: 39000, promoPrice: 36000, promoActive: true, imageUrl: 'https://i.ibb.co/zXqXG6x/crampon-diadora.webp', category: 'Crampons' },
    { id: 56, name: 'Nike Mercurial Vapor 15 Academy', description: 'Excellent rapport qualité-prix', price: 18000, imageUrl: 'https://i.ibb.co/dK5zZzH/crampon-vapor-15.webp', category: 'Crampons' },
    { id: 57, name: 'Adidas Copa Gloro FG', description: 'Style classique, performance moderne', price: 20000, imageUrl: 'https://i.ibb.co/Qv62hGR/crampon-copa-gloro.webp', category: 'Crampons' },
    { id: 58, name: 'Puma Ultra Match+ LL FG/AG', description: 'Vitesse sans lacets', price: 22000, imageUrl: 'https://i.ibb.co/42Gg9x7/crampon-puma-ultra.webp', category: 'Crampons' },
    { id: 59, name: 'New Balance Furon v7+ Pro FG', description: 'Conçue pour les finisseurs', price: 31000, imageUrl: 'https://i.ibb.co/tQY0R5g/crampon-nb-furon.webp', category: 'Crampons' },
    { id: 60, name: 'Mizuno Alpha Made in Japan FG', description: 'La vitesse selon Mizuno', price: 42000, promoPrice: 39000, promoActive: true, imageUrl: 'https://i.ibb.co/pZ4T53W/crampon-mizuno-alpha.webp', category: 'Crampons' },
    
    // 20 Basket
    { id: 61, name: 'Ballon Spalding NBA Zi/O Excel', description: 'Grip exceptionnel, pour intérieur/extérieur', price: 15000, imageUrl: 'https://i.ibb.co/tQZ0j78/basket-ballon-spalding.webp', category: 'Basket' },
    { id: 62, name: 'Chaussures Jordan Zion 3', description: 'Puissance et vitesse, style Zion Williamson', price: 40000, promoPrice: 36000, promoActive: true, imageUrl: 'https://i.ibb.co/mSgL32w/basket-jordan-zion3.webp', category: 'Basket' },
    { id: 63, name: 'Maillot Lakers - LeBron James', description: 'Swingman Edition, pour les fans des Lakers', price: 20000, imageUrl: 'https://i.ibb.co/YyY1nL6/basket-maillot-lakers.webp', category: 'Basket' },
    { id: 64, name: 'Chaussures Nike LeBron XXI', description: 'Stabilité et explosivité pour le King', price: 55000, imageUrl: 'https://i.ibb.co/5hW4nDD/basket-nike-lebron21.webp', category: 'Basket' },
    { id: 65, name: 'Ballon Wilson NBA Official Game', description: 'Le ballon officiel de la NBA', price: 25000, imageUrl: 'https://i.ibb.co/2N3w9Vb/basket-ballon-wilson.webp', category: 'Basket' },
    { id: 66, name: 'Chaussures Under Armour Curry 11', description: 'Le flow et la précision de Stephen Curry', price: 48000, imageUrl: 'https://i.ibb.co/pwnP4tK/basket-ua-curry11.webp', category: 'Basket' },
    { id: 67, name: 'Maillot Warriors - Stephen Curry', description: 'Représentez la Dub Nation', price: 20000, promoPrice: 18000, promoActive: true, imageUrl: 'https://i.ibb.co/mB8Y2Sf/basket-maillot-warriors.webp', category: 'Basket' },
    { id: 68, name: 'Chaussures Adidas Harden Vol. 8', 'description': 'Le style unique et la performance de James Harden', price: 45000, 'imageUrl': 'https://i.ibb.co/sKysY23/basket-adidas-harden8.webp', 'category': 'Basket' },
    { id: 69, name: 'Panier de basket sur pied', description: 'Ajustable en hauteur, pour jardin ou cour', price: 60000, imageUrl: 'https://i.ibb.co/2KHF4fF/basket-panier.webp', category: 'Basket' },
    { id: 70, name: 'Chaussures Nike G.T. Cut 3', description: 'Pour des changements de direction rapides', price: 52000, imageUrl: 'https://i.ibb.co/JqjT2W6/basket-nike-gtcut3.webp', category: 'Basket' },
    { id: 71, name: 'Maillot Celtics - Jayson Tatum', description: 'Le vert iconique de Boston', price: 20000, imageUrl: 'https://i.ibb.co/d2xL5pG/basket-maillot-celtics.webp', category: 'Basket' },
    { id: 72, name: 'Short de basket Nike Dri-FIT', description: 'Léger et respirant', price: 12000, promoPrice: 10000, promoActive: true, imageUrl: 'https://i.ibb.co/M9B5nC3/basket-short.webp', category: 'Basket' },
    { id: 73, name: 'Chaussures Puma MB.03 LaMelo Ball', description: 'Not From Here, le style de LaMelo', price: 42000, imageUrl: 'https://i.ibb.co/QvjXhL0/basket-puma-mb03.webp', category: 'Basket' },
    { id: 74, name: 'Manchon de compression Nike Pro', description: 'Maintien musculaire et protection', price: 8000, imageUrl: 'https://i.ibb.co/680DQPf/basket-manchon.webp', category: 'Basket' },
    { id: 75, name: 'Ballon Molten BG4500', description: 'Cuir composite, approuvé FIBA', price: 18000, imageUrl: 'https://i.ibb.co/JBrQj63/basket-ballon-molten.webp', category: 'Basket' },
    { id: 76, name: 'Chaussures Adidas Dame 8', description: 'Le sang-froid de Damian Lillard', price: 38000, imageUrl: 'https://i.ibb.co/k5JqTz5/basket-adidas-dame8.webp', category: 'Basket' },
    { id: 77, name: 'Sac à dos Nike Hoops Elite Pro', description: 'Pour transporter tout votre équipement', price: 22000, promoPrice: 19000, promoActive: true, imageUrl: 'https://i.ibb.co/dKGLW12/basket-sac.webp', category: 'Basket' },
    { id: 78, name: 'Maillot Bulls - Michael Jordan', description: 'Rétro, l\'ère du plus grand de tous les temps', price: 25000, imageUrl: 'https://i.ibb.co/0JjYfGk/basket-maillot-bulls.webp', category: 'Basket' },
    { id: 79, name: 'Chaussures Jordan Tatum 2', description: 'Légèreté et efficacité', price: 41000, imageUrl: 'https://i.ibb.co/gDFgN9S/basket-jordan-tatum2.webp', category: 'Basket' },
    { id: 80, name: 'Chaussettes Nike Elite Crew', description: 'Amorti et maintien ciblés', price: 7000, imageUrl: 'https://i.ibb.co/2YJ3y3f/basket-chaussettes.webp', category: 'Basket' },

    // 20 Équipements
    { id: 81, name: 'Gants de gardien Adidas Predator', description: 'Grip et protection pour les derniers remparts', price: 18000, imageUrl: 'https://i.ibb.co/Yd4B2gY/equip-gants.webp', category: 'Équipements' },
    { id: 82, name: 'Protège-tibias Nike Mercurial Lite', description: 'Protection légère et discrète', price: 9000, promoPrice: 7500, promoActive: true, imageUrl: 'https://i.ibb.co/f49bVnh/equip-protege-tibia.webp', category: 'Équipements' },
    { id: 83, name: 'Sac de sport Nike Academy', description: 'Compartiment sec/humide, spacieux', price: 16000, imageUrl: 'https://i.ibb.co/q1z6B6s/equip-sac-sport.webp', category: 'Équipements' },
    { id: 84, name: 'Chaussettes de foot Adidas Milano', description: 'Confort et maintien pour 90 minutes', price: 5000, imageUrl: 'https://i.ibb.co/fQMdF8Y/equip-chaussettes.webp', category: 'Équipements' },
    { id: 85, name: 'Ballon de foot Adidas UCL Pro', description: 'Le ballon officiel de la Ligue des Champions', price: 25000, imageUrl: 'https://i.ibb.co/hC8mQ2p/equip-ballon-ucl.webp', category: 'Équipements' },
    { id: 86, name: 'Gourde Nike Hyperfuel 700ml', description: 'Hydratation facile et rapide', price: 6000, imageUrl: 'https://i.ibb.co/p1T6Hn0/equip-gourde.webp', category: 'Équipements' },
    { id: 87, name: 'Pompe à ballon avec manomètre', description: 'Pour une pression toujours parfaite', price: 8000, promoPrice: 6500, promoActive: true, imageUrl: 'https://i.ibb.co/gMRy2F2/equip-pompe.webp', category: 'Équipements' },
    { id: 88, name: 'Chasubles d\'entraînement (lot de 10)', description: 'Pour délimiter les équipes', price: 15000, imageUrl: 'https://i.ibb.co/7j5xM0y/equip-chasubles.webp', category: 'Équipements' },
    { id: 89, name: 'Plots de délimitation (lot de 20)', description: 'Essentiel pour les exercices techniques', price: 10000, imageUrl: 'https://i.ibb.co/YPMt82w/equip-plots.webp', category: 'Équipements' },
    { id: 90, name: 'Sifflet d\'arbitre Fox 40', description: 'Puissant et fiable', price: 4000, imageUrl: 'https://i.ibb.co/42pLg9d/equip-sifflet.webp', category: 'Équipements' },
    { id: 91, name: 'Brassard de capitaine', description: 'Montrez qui est le leader', price: 3000, imageUrl: 'https://i.ibb.co/gW6xWzq/equip-brassard.webp', category: 'Équipements' },
    { id: 92, name: 'Mini buts de football (paire)', description: 'Parfait pour l\'entraînement ou le jardin', price: 30000, promoPrice: 27000, promoActive: true, imageUrl: 'https://i.ibb.co/k2vTqW7/equip-minibut.webp', category: 'Équipements' },
    { id: 93, name: 'Sac à crampons Adidas', description: 'Transportez vos chaussures proprement', price: 7000, imageUrl: 'https://i.ibb.co/2vVjR7Z/equip-sac-crampons.webp', category: 'Équipements' },
    { id: 94, name: 'Ruban adhésif pour chaussettes', description: 'Maintien parfait pendant le match', price: 2500, imageUrl: 'https://i.ibb.co/27jTqWv/equip-ruban.webp', category: 'Équipements' },
    { id: 95, name: 'Échelle de rythme', 'description': 'Améliorez votre agilité et votre coordination', price: 12000, 'imageUrl': 'https://i.ibb.co/j4d06Gq/equip-echelle.webp', 'category': 'Équipements' },
    { id: 96, name: 'T-shirt d\'entraînement Nike Dri-FIT', description: 'Restez au sec et à l\'aise', price: 10000, promoPrice: 8500, promoActive: true, imageUrl: 'https://i.ibb.co/rQfH6Jc/equip-tshirt.webp', category: 'Équipements' },
    { id: 97, name: 'Filet porte-ballons', description: 'Peut contenir jusqu\'à 10 ballons', price: 6000, imageUrl: 'https://i.ibb.co/N1sP4K7/equip-filet-ballon.webp', category: 'Équipements' },
    { id: 98, name: 'Casquette Adidas', description: 'Protection solaire et style', price: 8000, imageUrl: 'https://i.ibb.co/9G3tP23/equip-casquette.webp', category: 'Équipements' },
    { id: 99, name: 'Corde à sauter rapide', description: 'Idéal pour le cardio et l\'échauffement', price: 5000, imageUrl: 'https://i.ibb.co/51PgzD1/equip-corde.webp', category: 'Équipements' },
    { id: 100, name: 'Trousse de premiers secours sport', description: 'Pour les petits bobos du terrain', price: 13000, imageUrl: 'https://i.ibb.co/M8m4wWT/equip-trousse.webp', category: 'Équipements' },
];
