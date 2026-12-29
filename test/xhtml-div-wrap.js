/* globals describe, it */

var assert = require('assert');
var md = require('markdown-it');
var taskLists = require('..');

describe('divWrap with xhtmlOut (#15)', function() {
    it('keeps the wrapper <div> open around the checkbox and label in XHTML output', function() {
        var parser = md({ html: true, xhtmlOut: true }).use(taskLists, { divWrap: true });
        var html = parser.render('- [ ] unchecked item 1');

        assert.ok(html.indexOf('<div class="checkbox" />') === -1, 'wrapper div must not be self-closed: ' + html);
        assert.ok(
            html.indexOf('<div class="checkbox"><input type="checkbox" id="cbx_0" disabled="true" /><label for="cbx_0"> unchecked item 1</label></div>') !== -1,
            'wrapper div should contain the checkbox and label: ' + html
        );
    });

    it('still wraps checked items in XHTML output', function() {
        var parser = md({ html: true, xhtmlOut: true }).use(taskLists, { divWrap: true });
        var html = parser.render('- [x] done');

        assert.ok(
            html.indexOf('<div class="checkbox"><input type="checkbox" id="cbx_0" checked="true" disabled="true" /><label for="cbx_0"> done</label></div>') !== -1,
            'wrapper div should contain the checked checkbox and label: ' + html
        );
    });

    it('keeps the HTML output of divWrap unchanged', function() {
        var parser = md({ html: true }).use(taskLists, { divWrap: true });
        var html = parser.render('- [x] done');

        assert.ok(
            html.indexOf('<div class="checkbox"><input type="checkbox" id="cbx_0" checked="true" disabled="true"><label for="cbx_0"> done</label></div>') !== -1,
            html
        );
    });
});
