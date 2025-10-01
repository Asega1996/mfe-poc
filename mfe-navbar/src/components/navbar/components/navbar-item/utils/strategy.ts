type Strategy = (urls: string[]) => void;

const openInNewTab: Strategy = (urls) => {
    urls.forEach(url => window.open(url, '_blank'));
};

const redirect: Strategy = (urls) => {
    if (urls.length > 0) {
        window.location.href = urls[0]
    }
};

const strategyMap: Record<string, Strategy> = {
    newTab: openInNewTab,
    redirect: redirect,
};

export const executeStrategy = (strategyKey: string, urls: string[]) => {
    const strategy = strategyMap[strategyKey];
    strategy(urls);
}
