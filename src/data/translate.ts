import { Language } from "@/domain/enums/language.enum";
const translate = {
    [Language.English]:{
        header:{
            genres: 'Genres',
            categories: 'Categories',
            movies: 'Movies',
            tvShows: 'TV Shows',
            countries: 'Countries',
            actors: 'Actors',
            ReleasesSchedule: 'Releases Schedule',
            language: 'Language',
        },
        language: {
            english: 'English',
            vietnamese: 'Vietnamese',
            japanese: 'Japanese',
            korean: 'Korean',
            chinese: 'Chinese',
            russian: 'Russian',
            german: 'German',
            french: 'French',
        }
    },
    [Language.Vietnamese]:{
        header:{
            genres: 'Thể loại',
            categories: 'Danh mục',
            movies: 'Phim',
            tvShows: 'Phim truyền hình',
            countries: 'Quốc gia',
            actors: 'Diễn viên',
            ReleasesSchedule: 'Lịch phát hành',
            language: 'Ngôn ngữ',
        },
        language: {
            english: 'Tiếng Anh',
            vietnamese: 'Tiếng Việt',
            japanese: 'Tiếng Nhật',
            korean: 'Tiếng Hàn',
            chinese: 'Tiếng Trung',
            russian: 'Tiếng Nga',
            german: 'Tiếng Đức',
            french: 'Tiếng Pháp',
        }
    },
    [Language.Japanese]:{
        header:{
            genres: 'ジャンル',
            categories: 'カテゴリ',
            movies: '映画',
            tvShows: 'テレビショー',
            countries: '国',
            actors: '俳優',
            ReleasesSchedule: '公開スケジュール',
            language: '言語',
        },
        language: {
            english: '英語',
            vietnamese: 'ベトナム語',
            japanese: '日本語',
            korean: '韓国語',
            chinese: '中国語',
            russian: 'ロシア語',
            german: 'ドイツ語',
            french: 'フランス語',
        }
    },
    [Language.Korean]:{
        header:{
            genres: '장르',
            categories: '카테고리',
            movies: '영화',
            tvShows: 'TV 쇼',
            countries: '국가',
            actors: '배우',
            ReleasesSchedule: '개봉 일정',
            language: '언어',
        },
        language: {
            english: '영어',
            vietnamese: '베트남어',
            japanese: '일본어',
            korean: '한국어',
            chinese: '중국어',
            russian: '러시아어',
            german: '독일어',
            french: '프랑스어',
        }
    },
    [Language.Chinese]:{
        header:{
            genres: '類別',
            categories: '分類',
            movies: '電影',
            tvShows: '電視劇',
            countries: '國家',
            actors: '演員',
            ReleasesSchedule: '發行日程',
            language: '語言',
        },
        language: {
            english: '英語',
            vietnamese: 'ベトナム語',
            japanese: '日本語',
            korean: '韓国語',
            chinese: '中国語',
            russian: 'ロシア語',
            german: 'ドイツ語',
            french: 'フランス語',
        }
    },
    [Language.Russian]:{
        header:{
            genres: 'Жанры',
            categories: 'Категории',
            movies: 'Фильмы',
            tvShows: 'Телешоу',
            countries: 'Страны',
            actors: 'Актеры',
            ReleasesSchedule: 'Расписание выхода',
            language: 'Язык',
        },
        language: {
            english: 'Английский',
            vietnamese: 'Вьетнамский',
            japanese: 'Японский',
            korean: 'Корейский',
            chinese: 'Китайский',
            russian: 'Русский',
            german: 'Немецкий',
            french: 'Французский',
        }
    },
    [Language.German]:{
        header:{
            genres: 'Genres',
            categories: 'Kategorien',
            movies: 'Filme',
            tvShows: 'Fernsehshows',
            countries: 'Länder',
            actors: 'Schauspieler',
            ReleasesSchedule: 'Veröffentlichungsplan',
            language: 'Sprache',
        },
        language: {
            english: 'Englisch',
            vietnamese: 'Vietnamesisch',
            japanese: 'Japanisch',
            korean: 'Koreanisch',
            chinese: 'Chinesisch',
            russian: 'Русский',
            german: 'Немецкий',
            french: 'Французский',
        }
    },
    [Language.French]:{
        header:{
            genres: 'Genres',
            categories: 'Catégories',
            movies: 'Films',
            tvShows: 'Séries télévisées',
            countries: 'Pays',
            actors: 'Acteurs',
            ReleasesSchedule: 'Programme de sortie',
            language: 'Langue',
        },
        language: {
            english: 'Anglais',
            vietnamese: 'Vietnamien',
            japanese: 'Japonais',
            korean: 'Coréen',
            chinese: 'Chinois',
            russian: 'Русский',
            german: 'Немецкий',
            french: 'Французский',
        }
    }
}

export default translate;