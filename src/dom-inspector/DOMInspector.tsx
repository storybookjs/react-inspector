import React, { FC } from 'react';

import { DOMNodePreview } from './DOMNodePreview';
import { TreeView } from '../tree-view/TreeView';

import { shouldInline } from './shouldInline';
import { themeAcceptor } from '../styles';

const domIterator = function* (data: any) {
  if (data && data.childNodes) {
    const textInlined = shouldInline(data);

    if (textInlined) {
      return;
    }

    // Surface the shadow tree as a #shadow-root node, like DevTools.
    // Closed shadow roots are unreachable (data.shadowRoot is null).
    if (data.shadowRoot) {
      yield {
        name: '#shadow-root',
        data: data.shadowRoot,
      };
    }

    for (let i = 0; i < data.childNodes.length; i++) {
      const node = data.childNodes[i];

      if (node.nodeType === Node.TEXT_NODE && node.textContent.trim().length === 0) continue;

      yield {
        name: `${node.tagName ?? node.nodeName}[${i}]`,
        data: node,
      };
    }

    // at least 1 child node
    if (data.tagName) {
      yield {
        name: 'CLOSE_TAG',
        data: {
          tagName: data.tagName,
        },
        isCloseTag: true,
      };
    }
  }
};

const DOMInspector: FC<any> = (props) => {
  return <TreeView nodeRenderer={DOMNodePreview} dataIterator={domIterator} {...props} />;
};

// DOMInspector.propTypes = {
//   // The DOM Node to inspect
//   data: PropTypes.object.isRequired,
// };

const themedDOMInspector = themeAcceptor(DOMInspector);

export { themedDOMInspector as DOMInspector };
