var searchFunc = function(path, search_id, content_id) {
    'use strict';
    $.ajax({
        url: path,
        dataType: 'xml',
        success: function( xmlResponse ) {
            // 解释搜索数据
            let datas = $('entry', xmlResponse).map(function() {
                let title   = $('title', this).text().trim() || 'Untitled',
                    content = $('content',this).text().trim().replace(/<[^>]+>/g, ''),
                    url     = $('url', this).text();
                return { title, content, url };
            }).get();

            let $input  = document.getElementById(search_id),
                $result = document.getElementById(content_id);

            if ($input && $('#'+search_id).length > 0) {
                $input.addEventListener('input', function () {
                    $result.innerHTML = '';

                    let keywords = this.value.trim(),
                        str = `<h3>${keywords}</h3>`;
                        keywords = keywords.toLowerCase().split(/[\s\-]+/);

                    if (this.value.trim().length <= 0) {
                        return;
                    }

                    // 进行本地检索
                    datas.forEach(function (data) {
                        let isMatch       = true,
                            content_index = [],
                            index_title   = -1,
                            index_content = -1,
                            first_occur   = -1;

                        // 只匹配有内容的文章
                        if (data.content !== '') {
                            keywords.forEach(function (keyword, i) {
                                index_title   = data.title.toLowerCase().indexOf(keyword);
                                index_content = data.content.toLowerCase().indexOf(keyword);

                                if (index_title < 0 && index_content < 0) {
                                    isMatch = false;
                                } else {
                                    if (index_content < 0) {
                                        index_content = 0;
                                    }
                                    if (i == 0) {
                                        first_occur = index_content;
                                    }
                                }
                            });
                        } else {
                            isMatch = false;
                        }

                        // 展示搜索结果
                        if (isMatch) {
                            str += `<h4><a href="${data.url}">${data.title}</a></h4>`;

                            if (first_occur >= 0) {
                                // cut out 100 characters
                                let start = first_occur - 20,
                                    end = first_occur + 80;

                                if (start < 0) {
                                    start = 0;
                                }

                                if (start == 0) {
                                    end = 100;
                                }

                                if (end > data.content.length) {
                                    end = data.content.length;
                                }

                                let match_content = data.content.substr(start, end);

                                // 关键词高亮
                                keywords.forEach(function (keyword) {
                                    let regS = new RegExp(keyword, 'gi');
                                    match_content = match_content.replace(regS, `<em>${keyword}</em>`);
                                });

                                str += `<p>${match_content}...</p>`;
                            }
                        }
                    });

                    $result.innerHTML = str;
                });
            }
        }
    });
}
