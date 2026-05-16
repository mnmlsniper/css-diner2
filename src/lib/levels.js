// Non-translatable level data: selector, syntax, boardMarkup
// Translatable content (doThis, helpTitle, selectorName, help, examples) lives in src/i18n/

export const levels = [
  {
    selector: 'plate',
    syntax: 'A',
    boardMarkup: `
    <plate/>
    <plate/>
    `,
  },
  {
    selector: 'bento',
    syntax: 'A',
    boardMarkup: `
    <bento/>
    <plate/>
    <bento/>
    `,
  },
  {
    selector: '#fancy',
    syntax: '#id',
    boardMarkup: `
    <plate id="fancy"/>
    <plate/>
    <bento/>
    `,
  },
  {
    selector: 'plate apple',
    syntax: 'A&nbsp;&nbsp;B',
    boardMarkup: `
    <bento/>
    <plate>
      <apple/>
    </plate>
    <apple/>
    `,
  },
  {
    selector: '#fancy pickle',
    syntax: '#id&nbsp;&nbsp;A',
    boardMarkup: `
    <bento>
    <orange/>
    </bento>
    <plate id="fancy">
      <pickle/>
    </plate>
    <plate>
      <pickle/>
    </plate>
    `,
  },
  {
    selector: '.small',
    syntax: '.classname',
    boardMarkup: `
    <apple/>
    <apple class="small"/>
    <plate>
      <apple class="small"/>
    </plate>
    <plate/>
    `,
  },
  {
    selector: 'orange.small',
    syntax: 'A.className',
    boardMarkup: `
    <apple/>
    <apple class="small"/>
    <bento>
      <orange class="small"/>
    </bento>
    <plate>
      <orange/>
    </plate>
    <plate>
      <orange class="small"/>
    </plate>`,
  },
  {
    selector: 'bento orange.small',
    syntax: 'Put your back into it!',
    boardMarkup: `
    <bento>
      <orange/>
    </bento>
    <orange class="small"/>
    <bento>
      <orange class="small"/>
    </bento>
    <bento>
      <apple class="small"/>
    </bento>
    <bento>
      <orange class="small"/>
    </bento>
    `,
  },
  {
    selector: 'plate,bento',
    syntax: 'A, B',
    boardMarkup: `
    <pickle class="small"/>
    <pickle/>
    <plate>
      <pickle/>
    </plate>
    <bento>
      <pickle/>
    </bento>
    <plate>
      <pickle/>
    </plate>
    <pickle/>
    <pickle class="small"/>
    `,
  },
  {
    selector: '*',
    syntax: '*',
    boardMarkup: `
    <apple/>
    <plate>
      <orange class="small" />
    </plate>
    <bento/>
    <bento>
      <orange/>
    </bento>
    <plate id="fancy"/>
    `,
  },
  {
    selector: 'plate *',
    syntax: 'A&nbsp;&nbsp;*',
    boardMarkup: `
    <plate id="fancy">
      <orange class="small"/>
    </plate>
    <plate>
      <pickle/>
    </plate>
    <apple class="small"/>
    <plate>
      <apple/>
    </plate>`,
  },
  {
    selector: 'plate + apple',
    syntax: 'A + B',
    boardMarkup: `
    <bento>
      <apple class="small"/>
    </bento>
    <plate />
    <apple class="small"/>
    <plate />
    <apple/>
    <apple class="small"/>
    <apple class="small"/>
    `,
  },
  {
    selector: 'bento ~ pickle',
    syntax: 'A ~ B',
    boardMarkup: `
    <pickle/>
    <bento>
      <orange class="small"/>
    </bento>
    <pickle class="small"/>
    <pickle/>
    <plate>
      <pickle/>
    </plate>
    <plate>
      <pickle class="small"/>
    </plate>
    `,
  },
  {
    selector: 'plate > apple',
    syntax: 'A > B&nbsp;',
    boardMarkup: `
    <plate>
      <bento>
        <apple/>
      </bento>
    </plate>
    <plate>
      <apple/>
    </plate>
    <plate/>
    <apple/>
    <apple class="small"/>
    `,
  },
  {
    selector: 'plate :first-child',
    syntax: ':first-child',
    boardMarkup: `
    <bento/>
    <plate />
    <plate>
      <orange />
      <orange />
      <orange />
    </plate>
    <pickle class="small" />
    `,
  },
  {
    selector: 'plate :only-child',
    syntax: ':only-child',
    boardMarkup: `
    <plate>
      <apple/>
    </plate>
    <plate>
      <pickle />
    </plate>
    <bento>
      <pickle />
    </bento>
    <plate>
      <orange class="small"/>
      <orange/>
    </plate>
    <pickle class="small"/>
    `,
  },
  {
    selector: '.small:last-child',
    syntax: ':last-child',
    boardMarkup: `
    <plate id="fancy">
      <apple class="small"/>
    </plate>
    <plate/>
    <plate>
      <orange class="small"/>
      <orange>
    </plate>
    <pickle class="small"/>`,
  },
  {
    selector: ':nth-child(3)',
    syntax: ':nth-child(A)',
    boardMarkup: `
    <plate/>
    <plate/>
    <plate/>
    <plate id="fancy"/>
    `,
  },
  {
    selector: 'bento:nth-last-child(3)',
    syntax: ':nth-last-child(A)',
    boardMarkup: `
    <plate/>
    <bento/>
    <plate>
      <orange/>
      <orange/>
      <orange/>
    </plate>
    <bento/>
    `,
  },
  {
    selector: 'apple:first-of-type',
    syntax: ':first-of-type',
    boardMarkup: `
    <orange class="small"/>
    <apple/>
    <apple class="small"/>
    <apple/>
    <apple class="small"/>
    <plate>
      <orange class="small"/>
      <orange/>
    </plate>
    `,
  },
  {
    selector: 'plate:nth-of-type(even)',
    syntax: ':nth-of-type(A)',
    boardMarkup: `
    <plate/>
    <plate/>
    <plate/>
    <plate/>
    <plate id="fancy"/>
    <plate/>
    `,
  },
  {
    selector: 'plate:nth-of-type(2n+3)',
    syntax: ':nth-of-type(An+B)',
    boardMarkup: `
    <plate/>
    <plate>
      <pickle class="small" />
    </plate>
    <plate>
      <apple class="small" />
    </plate>
    <plate/>
    <plate>
      <apple />
    </plate>
    <plate/>
    `,
  },
  {
    selector: 'apple:only-of-type',
    syntax: ':only-of-type',
    boardMarkup: `
    <plate id="fancy">
      <apple class="small" />
      <apple />
    </plate>
    <plate>
      <apple class="small" />
    </plate>
    <plate>
      <pickle />
    </plate>
    `,
  },
  {
    selector: '.small:last-of-type',
    syntax: ':last-of-type',
    boardMarkup: `
    <orange class="small"/>
    <orange class="small" />
    <pickle />
    <pickle />
    <apple class="small" />
    <apple class="small" />
    `,
  },
  {
    selector: 'bento:empty',
    syntax: ':empty',
    boardMarkup: `
    <bento/>
    <bento>
      <pickle class="small"/>
    </bento>
    <plate/>
    <bento/>`,
  },
  {
    selector: 'apple:not(.small)',
    syntax: ':not(X)',
    boardMarkup: `
    <plate id="fancy">
      <apple class="small" />
    </plate>
    <plate>
      <apple />
    </plate>
    <apple />
    <plate>
      <orange class="small" />
    </plate>
    <pickle class="small" />
    `,
  },
  {
    selector: '[for]',
    syntax: '[attribute]',
    boardMarkup: `
    <bento><apple class="small"/></bento>
    <apple for="Ethan"/>
    <plate for="Alice"><pickle/></plate>
    <bento for="Clara"><orange/></bento>
    <pickle/>`,
  },
  {
    selector: 'plate[for]',
    syntax: 'A[attribute]',
    boardMarkup: `
    <plate for="Sarah"><pickle/></plate>
    <plate for="Luke"><apple/></plate>
    <plate/>
    <bento for="Steve"><orange/></bento>
    `,
  },
  {
    selector: '[for=Vitaly]',
    syntax: '[attribute="value"]',
    boardMarkup: `
    <apple for="Alexei" />
    <bento for="Albina"><apple /></bento>
    <bento for="Vitaly"><orange/></bento>
    <pickle/>
    `,
  },
  {
    selector: '[for^="Sa"]',
    syntax: '[attribute^="value"]',
    boardMarkup: `
    <plate for="Sam"><pickle/></plate>
    <bento for="Sarah"><apple class="small"/></bento>
    <bento for="Mary"><orange/></bento>
    `,
  },
  {
    selector: '[for$="ato"]',
    syntax: '[attribute$="value"]',
    boardMarkup: `
    <apple class="small"/>
    <bento for="Hayato"><pickle/></bento>
    <apple for="Ryota"></apple>
    <plate for="Minato"><orange/></plate>
    <pickle class="small"/>
    `,
  },
  {
    selector: '[for*="obb"]',
    syntax: '[attribute*="value"]',
    boardMarkup: `
    <bento for="Robbie"><apple /></bento>
    <bento for="Timmy"><pickle /></bento>
    <bento for="Bobby"><orange /></bento>
    `,
  },
]
