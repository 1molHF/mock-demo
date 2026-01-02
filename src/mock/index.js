// 引入mockjs
import Mock from 'mockjs';
// 设置延迟时间
// Mock.setup({
//   timeout: '3355'
// });

// 使用mockjs模拟数据
// Mock.mock('/product/search', {
Mock.mock(RegExp('/product/search.*'), {
    "ret": 0,
    "data": {
        "mtime": "@datetime",   // 随机生成日期时间
        "score|1-800": 6, // 随机生成1-800之间的整数
        "rank|1-100": 1,  // 随机生成1-100之间的整数
        "stars|1-5": 1,  // 随机生成1-5之间的整数
        "nickname": "@cname", // 随机生成中文名字
        // 生成图片
        "img": "@image('200x100', '#ffcc33', '#FFF', 'png', 'Fast Mock')"
    }
})