var hexo = hexo || {}
var map  = hexo.config.tag_map

var unqiue = function(array) {
    var cache=[];
    var myresult=[];
    //将数组元素转为对象的 key
    for(var i=0;i<array.length;i++){
        cache[array[i]]=i;
    };

    //存储 key(实际的数组元素)
    for(key in cache){
        myresult.push(key);
    };

    return myresult;
}

hexo.extend.helper.register('featured', function(post, size = '800x600'){
    let src = `https://source.unsplash.com/${size}/daily?`

    if (post.featured && post.featured.length) {
        src = post.featured
    } else {
        let tags = []

        post.tags.each(tag => {
            tags.push(map[tag.name] || 'permaculture')
        })

        tags = unqiue(tags)
        src += tags.join(',')
    }

    let html = `<img class="featured-image" width="auto" height="auto" alt="${post.title}" src="${src}">`

    return html
});