import test from 'node:test';import assert from 'node:assert/strict';import {fleet,pose,models,cycle,fleetMetrics} from '../public/forklifts.js';
const p={length:40,width:26,racks:[],g2p:false};
test('forklift cycle and models',()=>{let v=fleet(p,3);assert.equal(v.length,3);for(let q of v){let c=cycle(q);assert.ok(c.len>3);for(let t of [0,3,7,30,100]){let x=pose(q,t);assert.ok(Number.isFinite(x.x)&&Number.isFinite(x.lift));assert.ok(x.completed>=0)}assert.ok(fleetMetrics([q],60)[0].rate>0)}assert.ok(models(v,4,1,(...args)=>args).length>60)});
test('blocked warehouse produces no routes',()=>assert.equal(fleet({...p,length:2,width:2},3).length,0));
