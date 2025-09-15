
export type Language = {
    code: LanguageCode;
    name: string;
};

export type LanguageCode = 'en' | 'hi' | 'as' | 'bn' | 'mni' | 'lus' | 'kha' | 'grt' | 'nag';

export const LANGUAGES: Language[] = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'Hindi' },
    { code: 'as', name: 'Assamese' },
    { code: 'bn', name: 'Bengali' },
    { code: 'mni', name: 'Manipuri (Meitei)' },
    { code: 'lus', name: 'Mizo' },
    { code: 'kha', name: 'Khasi' },
    { code: 'grt', name: 'Garo' },
    { code: 'nag', name: 'Nagamese' },
];
