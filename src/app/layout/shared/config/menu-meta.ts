import { MenuItem } from '../models/menu.model';

// menu items for two column menu layout 
const TWO_COl_MENU_ITEMS: MenuItem[] = [
    {
        key: 'dashboard',
        icon: 'home',
        label: 'Trang chủ',
        isTitle: true,
        children: [
            {
                key: 'ds-ecommerce',
                label: 'Ecommerce',
                link: '/dashboard/ecommerce',
                parentKey: 'dashboard',
            },
            {
                key: 'ds-analytics',
                label: 'Analytics',
                link: '/dashboard/analytics',
                parentKey: 'dashboard',
            }
        ],
    },
    {
        key: 'system',
        icon: 'users',
        label: 'Hệ thống',
        isTitle: true,
        children: [
            {
                key: 'sys-account',
                label: 'Tài khoản',
                link: '/system/users',
                parentKey: 'system',
            },
            {
                key: 'sys-permision',
                label: 'Chức năng',
                link: '/system/permission',
                parentKey: 'system',
            },
            {
                key: 'sys-role',
                label: 'Nhóm quyền',
                link: '/system/role',
                parentKey: 'system',
            }
        ],
    },
    {
        key: 'package',
        icon: 'archive',
        label: 'Quản lý gói',
        isTitle: true,
        children: [
            {
                key: 'package_list',
                label: 'Quản lý gói',
                link: '/package/list',
                parentKey: 'package',
            }, {
                key: 'revenue',
                label: 'Doanh thu',
                link: '/package/revenue',
                parentKey: 'package',
            },
        ],
    },
    {
        key: 'editor-office',
        icon: 'aperture',
        label: 'Quản lý tòa soạn',
        isTitle: false,
        link: '/editor-office',
    },
    {
        key: 'news',
        icon: 'book-open',
        label: 'Quản lý tin bài',
        isTitle: true,
        children: [
            {
                key: 'copyright_notice',
                label: 'Báo bản quyền',
                link: '/news/copyright-notice',
                parentKey: 'news',
            }, {
                key: 'topic',
                label: 'Chủ đề',
                link: '/category/type',
                parentKey: 'news',
            },

        ],
    },
    {
        key: 'category',
        icon: 'align-justify',
        label: 'Danh mục',
        isTitle: true,
        children: [
            {
                key: 'category-type',
                label: 'Thể loại',
                link: '/category/type',
                parentKey: 'category',
            }
        ],
    }, {
        key: 'setting',
        icon: 'settings',
        label: 'Cài đặt',
        isTitle: true,
        children: [
            {
                key: 'setting-config',
                label: 'Cấu hình',
                link: '/setting/config',
                parentKey: 'setting',
            }, {
                key: 'setting-noti',
                label: 'Thông báo',
                link: '/setting/notification',
                parentKey: 'setting',
            }, {
                key: 'setting-report',
                label: 'Báo cáo',
                link: '/setting/report',
                parentKey: 'setting',
            }, {
                key: 'setting-support',
                label: 'Trợ giúp',
                link: '/setting/support',
                parentKey: 'setting',
            }
        ],
    },
];

export { TWO_COl_MENU_ITEMS };