function isPrimitive(val)
{
    return val===null || (typeof(val)!='object' && typeof(val)!='function')
}
isPrimitive(1);          // true
isPrimitive('a');        // true
isPrimitive(null);       // true
isPrimitive(undefined);  // true
isPrimitive(Symbol());   // true
isPrimitive(1n);         // true
isPrimitive({});         // false
isPrimitive([]);         // false
isPrimitive(()=>{}); 