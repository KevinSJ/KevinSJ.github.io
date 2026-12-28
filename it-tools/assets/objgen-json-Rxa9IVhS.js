import{$t as e,C as t,D as n,Dt as r,Ft as i,K as a,P as o,b as s,k as c,lt as l,m as u}from"./vue.runtime.esm-bundler-oxK4LWpX.js";import{t as d}from"./TextareaCopyable-CyjuCNUa.js";import{i as f}from"./queryParams-DkoWOHGA.js";import{n as p}from"./vue-i18n.runtime-DYrrSVxH.js";import{t as m}from"./FormatTransformer-zHBYZ8O7.js";import{t as h}from"./objgen-CDHUZhQu.js";o(),l(),i();var g={"mb-1":``},_=`// Model & generate Live JSON data values
// interactively using a simple syntax.
// String is the default value type
product = Live JSON generator

// Number, Date & Boolean are also supported
// Specify types after property names
version n = 3.1
releaseDate d = 2014-06-25
demo b = true

// Tabs or spaces define complex values
person
  id number = 12345
  name = John Doe
  phones
    home = 800-123-4567
    mobile = 877-123-1234

  // Use [] to define simple type arrays
  email[] s = jd@example.com, jd@example.org
  dateOfBirth d = 1980-01-02
  registered b = true

  // Use [] or [n] to define object arrays
  emergencyContacts[]
    name s = Jane Doe
    phone s = 888-555-1212
    relationship = spouse
  emergencyContacts[]
    name s = Justin Doe
    phone s = 877-123-1212
    relationship = parent
`,v=c({__name:`objgen-json`,setup(i){let{t:o}=p(),c=f({name:`indent`,storageName:`objgen-json:i`,defaultValue:2});function l(e){try{return h(e,{numSpaces:c.value})}catch(e){return`/* ERROR: ${e.toString()} */`}}return(i,c)=>{let f=d,p=m;return a(),t(u,null,[s(`details`,g,[s(`summary`,null,e(r(o)(`tools.objgen-json.texts.tag-documentation`)),1),n(f,{value:_,language:`toml`})]),n(p,{"input-label":r(o)(`tools.objgen-json.texts.input-label-objgen-json-definition`),"input-default":_,"input-placeholder":r(o)(`tools.objgen-json.texts.input-placeholder-put-your-objgen-json-definition-here`),"output-label":r(o)(`tools.objgen-json.texts.output-label-generated-json`),"output-language":`json`,transformer:l,"download-file-name":`output.json`},null,8,[`input-label`,`input-placeholder`,`output-label`])],64)}}});export{v as default};