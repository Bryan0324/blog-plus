import { addPage, NamedPage } from '@hydrooj/ui-default';
import { i18n } from '@hydrooj/ui-default/utils/base';

function getElementByXPath(xpath: string): HTMLElement {
    return document.evaluate(xpath, document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue as HTMLElement;
}

addPage(new NamedPage(['blog_main'], async () => {
    const button = document.createElement('a');
    button.href = '/blog';
    button.className = 'expanded primary button';
    button.textContent = i18n('Blog List');
    getElementByXPath('//*[@id="panel"]/div[3]/div/div[2]/div/div[2]/p').appendChild(button);
}));