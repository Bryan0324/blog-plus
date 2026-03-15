import { Context, Filter, Handler, param, Types, UserModel } from 'hydrooj';
import { BlogModel, BlogDoc } from '@hydrooj/blog';

class BlogMainHandler extends Handler {
    @param('q', Types.String, true)
    @param('page', Types.PositiveInt, true)
    async get(domainId: string, q: string = '', page = 1) {
        const query: Filter<BlogDoc> = {};
        if (q) {
            query.$or = [
                { title: { $regex: q, $options: 'i' } },
                { content: { $regex: q, $options: 'i' } },
            ];
        }
        const [ddocs, dpcount] = await this.ctx.db.paginate(
            BlogModel.getMulti(query),
            page,
            10,
        );
        console.log(ddocs);
        let new_ddocs = await Promise.all(ddocs.map(async (doc) => {
            return {
                ...doc,
                author: await UserModel.getById('system', doc.owner)
            };
        }));
        
        this.response.template = 'blog_list.html';
        this.response.body = {
            ddocs: new_ddocs,
            dpcount,
            page,
            q,
        };
    }
}

export async function apply(ctx: Context) {
    ctx.i18n.load('zh', {
        // ... existing translations
        blog_list: '博客列表',
        'Blog List': '博客列表',
        "Search blogs": '搜索博客',
    });
    ctx.i18n.load('zh_TW', {
        // ... existing translations
        blog_list: '部落格列表',
        'Blog List': '部落格列表',
        "Search blogs": '搜索部落格',
    });
    ctx.i18n.load('kr', {
        // ... existing translations
        blog_list: '블로그 목록',
        'Blog List': '블로그 목록',
        "Search blogs": '블로그 검색',
    });
    ctx.i18n.load('en', {
        // ... existing translations
        blog_list: 'Blog List',
        'Blog List': 'Blog List',
        "Search blogs": 'Search blogs',
    });
    ctx.Route('blog_list', '/blog', BlogMainHandler);
}